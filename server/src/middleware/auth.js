const { verifyAccessToken } = require('../utils/jwt');
const pool = require('../db/pool');

/**
 * Protect routes – requires a valid Bearer JWT in Authorization header
 */
async function protect(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided. Please log in.' });
    }

    const token = header.split(' ')[1];
    const decoded = verifyAccessToken(token);

    // Attach user from DB (so we always have fresh role/status)
    const { rows } = await pool.query(
      'SELECT id, first_name, last_name, email, role, status FROM users WHERE id = $1',
      [decoded.id]
    );

    if (!rows.length) {
      return res.status(401).json({ success: false, message: 'User no longer exists.' });
    }

    if (rows[0].status === 'suspended') {
      return res.status(403).json({ success: false, message: 'Account suspended. Contact support.' });
    }

    req.user = rows[0];
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
}

/**
 * Restrict to specific roles: restrictTo('admin'), restrictTo('admin', 'staff')
 */
function restrictTo(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to perform this action.',
      });
    }
    next();
  };
}

module.exports = { protect, restrictTo };
