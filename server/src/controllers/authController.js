const bcrypt   = require('bcryptjs');
const crypto   = require('crypto');
const pool     = require('../db/pool');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../services/email');

/* ─── helpers ─────────────────────────────────────────────── */
function randomToken() {
  return crypto.randomBytes(32).toString('hex');
}

function cookieOpts(maxAgeDays = 30) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: maxAgeDays * 24 * 60 * 60 * 1000,
  };
}

/* ─── REGISTER ────────────────────────────────────────────── */
async function register(req, res, next) {
  try {
    const {
      firstName, lastName, email, phone, phoneCode,
      nationality, country, serviceInterest, password,
    } = req.body;

    // Check duplicate
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
    if (existing.rows.length) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const passwordHash  = await bcrypt.hash(password, 12);
    const verifyToken   = randomToken();
    const verifyExpiry  = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 h
    const fullPhone     = phoneCode ? `${phoneCode}${phone}` : phone;

    const { rows } = await pool.query(`
      INSERT INTO users
        (first_name, last_name, email, phone, nationality, country_of_residence,
         service_interest, password_hash, email_verify_token, email_verify_expiry)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING id, first_name, last_name, email, role, status
    `, [
      firstName, lastName, email.toLowerCase(), fullPhone,
      nationality || null, country || null,
      serviceInterest || null, passwordHash,
      verifyToken, verifyExpiry,
    ]);

    const user = rows[0];

    // Send verification email (don't block response on email failure)
    sendVerificationEmail(user, verifyToken).catch(err =>
      console.error('Verification email failed:', err.message)
    );

    res.status(201).json({
      success: true,
      message: 'Account created. Please check your email to verify your address.',
      data: { id: user.id, firstName: user.first_name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
}

/* ─── VERIFY EMAIL ────────────────────────────────────────── */
async function verifyEmail(req, res, next) {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).json({ success: false, message: 'Token missing.' });

    const { rows } = await pool.query(`
      UPDATE users
      SET email_verified = TRUE, status = 'active',
          email_verify_token = NULL, email_verify_expiry = NULL
      WHERE email_verify_token = $1
        AND email_verify_expiry > NOW()
      RETURNING id, email, first_name
    `, [token]);

    if (!rows.length) {
      return res.status(400).json({ success: false, message: 'Invalid or expired verification link.' });
    }

    res.json({ success: true, message: 'Email verified. You can now log in.' });
  } catch (err) {
    next(err);
  }
}

/* ─── LOGIN ───────────────────────────────────────────────── */
async function login(req, res, next) {
  try {
    const { email, password, remember } = req.body;

    const { rows } = await pool.query(
      'SELECT * FROM users WHERE email = $1', [email.toLowerCase()]
    );

    if (!rows.length) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const user = rows[0];

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!user.email_verified) {
      return res.status(403).json({ success: false, message: 'Please verify your email address first.' });
    }

    if (user.status === 'suspended') {
      return res.status(403).json({ success: false, message: 'Account suspended. Contact support.' });
    }

    const payload = { id: user.id, role: user.role };
    const accessToken  = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    // Persist refresh token + last login
    await pool.query(
      'UPDATE users SET refresh_token = $1, last_login = NOW() WHERE id = $2',
      [refreshToken, user.id]
    );

    // HttpOnly cookie for refresh token
    const days = remember ? 30 : 1;
    res.cookie('rt', refreshToken, cookieOpts(days));

    res.json({
      success: true,
      message: 'Logged in successfully.',
      data: {
        accessToken,
        user: {
          id: user.id,
          firstName: user.first_name,
          lastName: user.last_name,
          email: user.email,
          role: user.role,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

/* ─── REFRESH TOKEN ───────────────────────────────────────── */
async function refreshToken(req, res, next) {
  try {
    const token = req.cookies?.rt;
    if (!token) return res.status(401).json({ success: false, message: 'No refresh token.' });

    const decoded = verifyRefreshToken(token);

    const { rows } = await pool.query(
      'SELECT id, role, status, refresh_token FROM users WHERE id = $1', [decoded.id]
    );

    if (!rows.length || rows[0].refresh_token !== token) {
      return res.status(401).json({ success: false, message: 'Invalid refresh token.' });
    }

    if (rows[0].status === 'suspended') {
      return res.status(403).json({ success: false, message: 'Account suspended.' });
    }

    const accessToken = signAccessToken({ id: rows[0].id, role: rows[0].role });
    res.json({ success: true, data: { accessToken } });
  } catch (err) {
    next(err);
  }
}

/* ─── LOGOUT ─────────────────────────────────────────────── */
async function logout(req, res, next) {
  try {
    const token = req.cookies?.rt;
    if (token) {
      await pool.query('UPDATE users SET refresh_token = NULL WHERE refresh_token = $1', [token]);
    }
    res.clearCookie('rt');
    res.json({ success: true, message: 'Logged out.' });
  } catch (err) {
    next(err);
  }
}

/* ─── FORGOT PASSWORD ────────────────────────────────────── */
async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);

    // Always return 200 to avoid email enumeration
    if (!rows.length) {
      return res.json({ success: true, message: 'If that email exists, a reset link has been sent.' });
    }

    const resetToken  = randomToken();
    const resetExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await pool.query(
      'UPDATE users SET reset_token = $1, reset_token_expiry = $2 WHERE id = $3',
      [resetToken, resetExpiry, rows[0].id]
    );

    sendPasswordResetEmail(rows[0], resetToken).catch(err =>
      console.error('Reset email failed:', err.message)
    );

    res.json({ success: true, message: 'If that email exists, a reset link has been sent.' });
  } catch (err) {
    next(err);
  }
}

/* ─── RESET PASSWORD ─────────────────────────────────────── */
async function resetPassword(req, res, next) {
  try {
    const { token, password } = req.body;

    const { rows } = await pool.query(`
      SELECT id FROM users
      WHERE reset_token = $1 AND reset_token_expiry > NOW()
    `, [token]);

    if (!rows.length) {
      return res.status(400).json({ success: false, message: 'Invalid or expired reset token.' });
    }

    const hash = await bcrypt.hash(password, 12);
    await pool.query(`
      UPDATE users
      SET password_hash = $1, reset_token = NULL, reset_token_expiry = NULL,
          refresh_token = NULL
      WHERE id = $2
    `, [hash, rows[0].id]);

    res.clearCookie('rt');
    res.json({ success: true, message: 'Password reset successfully. Please log in.' });
  } catch (err) {
    next(err);
  }
}

/* ─── GET ME ─────────────────────────────────────────────── */
async function getMe(req, res) {
  const { rows } = await pool.query(`
    SELECT id, first_name, last_name, email, phone, nationality,
           country_of_residence, service_interest, role, status, created_at
    FROM users WHERE id = $1
  `, [req.user.id]);

  res.json({ success: true, data: rows[0] });
}

module.exports = {
  register, verifyEmail, login, refreshToken,
  logout, forgotPassword, resetPassword, getMe,
};
