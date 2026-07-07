const pool = require('../db/pool');
const crypto = require('crypto');

/**
 * PUBLIC: Subscribe to newsletter
 */
async function subscribe(req, res, next) {
  try {
    const { email } = req.body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }

    // Check if already subscribed
    const { rows: existing } = await pool.query(
      'SELECT id, status FROM newsletter_subscribers WHERE email = $1',
      [email.toLowerCase()]
    );

    if (existing.length > 0) {
      if (existing[0].status === 'active') {
        return res.json({ success: true, message: 'You are already subscribed!' });
      } else {
        // Reactivate
        await pool.query(
          'UPDATE newsletter_subscribers SET status = $1, subscribed_at = NOW() WHERE email = $2',
          ['active', email.toLowerCase()]
        );
        return res.json({ success: true, message: 'Subscription reactivated!' });
      }
    }

    // New subscription
    const confirmToken = crypto.randomBytes(32).toString('hex');
    await pool.query(
      'INSERT INTO newsletter_subscribers (email, confirm_token) VALUES ($1, $2)',
      [email.toLowerCase(), confirmToken]
    );

    // Send confirmation email via Brevo/nodemailer
    const { sendNewsletterConfirmEmail } = require('../services/email');
    sendNewsletterConfirmEmail(email.toLowerCase(), confirmToken).catch(e =>
      console.error('Newsletter confirm email error:', e.message)
    );
    await pool.query(
      'UPDATE newsletter_subscribers SET confirmed_at = NOW() WHERE email = $1',
      [email.toLowerCase()]
    );

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to newsletter!',
    });
  } catch (err) {
    next(err);
  }
}

/**
 * PUBLIC: Unsubscribe
 */
async function unsubscribe(req, res, next) {
  try {
    const { email, token } = req.query;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email required.' });
    }

    await pool.query(
      `UPDATE newsletter_subscribers 
       SET status = 'unsubscribed', unsubscribed_at = NOW() 
       WHERE email = $1`,
      [email.toLowerCase()]
    );

    res.json({ success: true, message: 'Unsubscribed successfully.' });
  } catch (err) {
    next(err);
  }
}

/**
 * ADMIN: Get all subscribers
 */
async function getSubscribers(req, res, next) {
  try {
    const { status = 'active', page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    const { rows } = await pool.query(
      `SELECT email, status, confirmed_at, subscribed_at 
       FROM newsletter_subscribers 
       WHERE status = $1 
       ORDER BY subscribed_at DESC 
       LIMIT $2 OFFSET $3`,
      [status, limit, offset]
    );

    const { rows: countRows } = await pool.query(
      'SELECT COUNT(*) FROM newsletter_subscribers WHERE status = $1',
      [status]
    );

    res.json({
      success: true,
      data: rows,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: Number(countRows[0].count),
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * ADMIN: Send email broadcast to all subscribers via Brevo
 */
async function sendBroadcast(req, res, next) {
  try {
    const { subject, htmlContent, textContent } = req.body;

    if (!subject || !htmlContent) {
      return res.status(400).json({
        success: false,
        message: 'Subject and HTML content are required.',
      });
    }

    // Get all active subscribers
    const { rows: subscribers } = await pool.query(
      'SELECT email FROM newsletter_subscribers WHERE status = $1 AND confirmed_at IS NOT NULL',
      ['active']
    );

    if (subscribers.length === 0) {
      return res.json({ success: true, message: 'No active subscribers to send to.' });
    }

    // Send via Brevo API
    const SibApiV3Sdk = require('sib-api-v3-sdk');
    const defaultClient = SibApiV3Sdk.ApiClient.instance;
    const apiKey = defaultClient.authentications['api-key'];
    apiKey.apiKey = process.env.BREVO_API_KEY;

    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

    // Batch emails (Brevo allows up to 1000 recipients per email)
    const batchSize = 500;
    const batches = [];

    for (let i = 0; i < subscribers.length; i += batchSize) {
      batches.push(subscribers.slice(i, i + batchSize));
    }

    let sent = 0;
    for (const batch of batches) {
      const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmail.sender = {
        email: process.env.EMAIL_FROM_ADDRESS || 'info@ramatravels.com',
        name: 'Rama Travels Rwanda',
      };
      sendSmtpEmail.to = batch.map(s => ({ email: s.email }));
      sendSmtpEmail.subject = subject;
      sendSmtpEmail.htmlContent = htmlContent;
      if (textContent) sendSmtpEmail.textContent = textContent;

      await apiInstance.sendTransacEmail(sendSmtpEmail);
      sent += batch.length;
    }

    res.json({
      success: true,
      message: `Email sent to ${sent} subscribers.`,
      data: { sent, total: subscribers.length },
    });
  } catch (err) {
    console.error('Brevo broadcast error:', err);
    next(err);
  }
}

module.exports = {
  subscribe,
  unsubscribe,
  getSubscribers,
  sendBroadcast,
};
