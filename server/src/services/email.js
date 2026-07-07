const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const FROM = process.env.EMAIL_FROM || '"Rama Travels" <info@ramatravels.com>';
const CLIENT = process.env.CLIENT_URL || 'http://127.0.0.1:5500';

/**
 * Send email verification link
 */
async function sendVerificationEmail(user, token) {
  const link = `${CLIENT}/verify-email.html?token=${token}`;
  await transporter.sendMail({
    from: FROM,
    to: user.email,
    subject: 'Verify your Rama Travels account',
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;padding:32px">
        <img src="${CLIENT}/logo.webp" alt="Rama Travels" height="44" style="margin-bottom:24px">
        <h2 style="color:#1f2937;margin-bottom:16px">Welcome, ${user.first_name}!</h2>
        <p style="color:#6b7280;line-height:1.7">
          Thank you for registering with Rama Travels Rwanda. Please verify your email address to activate your account.
        </p>
        <a href="${link}"
           style="display:inline-block;margin:28px 0;padding:14px 32px;background:#7f1d1d;color:white;
                  text-decoration:none;border-radius:10px;font-weight:700;font-size:15px">
          Verify Email Address
        </a>
        <p style="color:#9ca3af;font-size:13px">This link expires in 24 hours. If you didn't create an account, ignore this email.</p>
      </div>
    `,
  });
}

/**
 * Send password reset link
 */
async function sendPasswordResetEmail(user, token) {
  const link = `${CLIENT}/reset-password.html?token=${token}`;
  await transporter.sendMail({
    from: FROM,
    to: user.email,
    subject: 'Reset your Rama Travels password',
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;padding:32px">
        <img src="${CLIENT}/logo.webp" alt="Rama Travels" height="44" style="margin-bottom:24px">
        <h2 style="color:#1f2937;margin-bottom:16px">Password Reset Request</h2>
        <p style="color:#6b7280;line-height:1.7">
          We received a request to reset your password for your Rama Travels account. Click below to set a new password.
        </p>
        <a href="${link}"
           style="display:inline-block;margin:28px 0;padding:14px 32px;background:#7f1d1d;color:white;
                  text-decoration:none;border-radius:10px;font-weight:700;font-size:15px">
          Reset Password
        </a>
        <p style="color:#9ca3af;font-size:13px">This link expires in 1 hour. If you didn't request a reset, ignore this email.</p>
      </div>
    `,
  });
}

/**
 * Notify client their application status changed
 */
async function sendStatusUpdateEmail(user, appType, newStatus) {
  const statusLabel = newStatus.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  await transporter.sendMail({
    from: FROM,
    to: user.email,
    subject: `Your ${appType} application status: ${statusLabel}`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;padding:32px">
        <img src="${CLIENT}/logo.webp" alt="Rama Travels" height="44" style="margin-bottom:24px">
        <h2 style="color:#1f2937">Application Update</h2>
        <p style="color:#6b7280;line-height:1.7">
          Dear ${user.first_name}, your <strong>${appType}</strong> application status has been updated to
          <strong style="color:#7f1d1d">${statusLabel}</strong>.
        </p>
        <p style="color:#6b7280">Log in to your Rama Travels account to view details and next steps.</p>
        <a href="${CLIENT}/login.html"
           style="display:inline-block;margin:24px 0;padding:12px 28px;background:#7f1d1d;color:white;
                  text-decoration:none;border-radius:10px;font-weight:600;font-size:14px">
          View My Application
        </a>
      </div>
    `,
  });
}

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendStatusUpdateEmail,
  sendBookingConfirmationEmail,
  sendContactAutoReplyEmail,
  sendNewsletterConfirmEmail,
};

/**
 * Confirm booking (tour or flight) to client
 */
async function sendBookingConfirmationEmail(user, bookingType, details) {
  const typeLabel = bookingType === 'tour' ? 'Tour Booking' : 'Flight Booking';
  const detailRows = Object.entries(details)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#6b7280;font-size:13px;text-transform:capitalize">${k.replace(/_/g,' ')}</td><td style="padding:6px 12px;color:#1f2937;font-size:13px;font-weight:600">${v}</td></tr>`)
    .join('');

  await transporter.sendMail({
    from: FROM,
    to: user.email,
    subject: `${typeLabel} Confirmed – Rama Travels`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;padding:32px">
        <img src="${CLIENT}/logo.webp" alt="Rama Travels" height="44" style="margin-bottom:24px">
        <h2 style="color:#1f2937;margin-bottom:8px">Your ${typeLabel} is Confirmed! ✈</h2>
        <p style="color:#6b7280;line-height:1.7;margin-bottom:24px">
          Dear ${user.first_name}, thank you for booking with Rama Travels. Here are your booking details:
        </p>
        <table style="width:100%;border-collapse:collapse;background:#f9fafb;border-radius:8px;overflow:hidden;margin-bottom:24px">
          ${detailRows}
        </table>
        <p style="color:#6b7280;font-size:13px;line-height:1.7">Our team will be in touch shortly to confirm your arrangements. For any questions, reply to this email or call <strong>+250 788 000 000</strong>.</p>
        <a href="${CLIENT}/login.html"
           style="display:inline-block;margin:20px 0;padding:12px 28px;background:#7f1d1d;color:white;
                  text-decoration:none;border-radius:10px;font-weight:600;font-size:14px">
          View My Bookings
        </a>
      </div>
    `,
  });
}

/**
 * Auto-reply to contact form submission
 */
async function sendContactAutoReplyEmail(name, email, subject) {
  await transporter.sendMail({
    from: FROM,
    to: email,
    subject: `We received your message – Rama Travels`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;padding:32px">
        <img src="${CLIENT}/logo.webp" alt="Rama Travels" height="44" style="margin-bottom:24px">
        <h2 style="color:#1f2937;margin-bottom:8px">Thanks for reaching out, ${name}!</h2>
        <p style="color:#6b7280;line-height:1.7">
          We've received your inquiry about <strong>${subject || 'our services'}</strong> and our team will get back to you within <strong>24 hours</strong>.
        </p>
        <div style="margin:24px 0;padding:16px 20px;background:#fef2f2;border-left:4px solid #7f1d1d;border-radius:4px">
          <p style="color:#7f1d1d;font-size:13px;margin:0;font-weight:600">Need urgent help?</p>
          <p style="color:#6b7280;font-size:13px;margin:4px 0 0">Call us: <strong>+250 788 000 000</strong> or WhatsApp: <strong>+250 788 000 000</strong></p>
        </div>
        <p style="color:#9ca3af;font-size:12px;margin-top:32px">Rama Travels Rwanda · KG 123 Street, Kigali · info@ramatravels.com</p>
      </div>
    `,
  });
}

/**
 * Newsletter subscription confirmation
 */
async function sendNewsletterConfirmEmail(email, confirmToken) {
  const link = `${CLIENT}/index.html?newsletter=confirmed`;
  await transporter.sendMail({
    from: FROM,
    to: email,
    subject: 'Welcome to Rama Travels Newsletter!',
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;padding:32px">
        <img src="${CLIENT}/logo.webp" alt="Rama Travels" height="44" style="margin-bottom:24px">
        <h2 style="color:#1f2937;margin-bottom:8px">You're subscribed! 🎉</h2>
        <p style="color:#6b7280;line-height:1.7">
          Thank you for subscribing to the Rama Travels newsletter. You'll be the first to know about exclusive travel deals, visa updates, and new tour packages.
        </p>
        <a href="${link}"
           style="display:inline-block;margin:24px 0;padding:12px 28px;background:#7f1d1d;color:white;
                  text-decoration:none;border-radius:10px;font-weight:600;font-size:14px">
          Explore Our Services
        </a>
        <p style="color:#9ca3af;font-size:12px;margin-top:24px">
          Don't want emails? <a href="${CLIENT}/server/unsubscribe?email=${encodeURIComponent(email)}" style="color:#7f1d1d">Unsubscribe here</a>.
        </p>
      </div>
    `,
  });
}
