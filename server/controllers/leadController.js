import Lead from '../models/Lead.js';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';

// Specific rate limit for the lead capture form: max 10 requests per 15 minutes per IP
export const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many requests. Please wait 15 minutes before saving/exporting another result.'
  }
});

// Configure Nodemailer transporter utilizing Gmail SMTP (or fallback if empty)
const createMailTransporter = () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
      }
    });
  }
  return null;
};

export const captureLead = async (req, res) => {
  const { email, calculatorSlug, calculationResult } = req.body;

  // Basic presence checks
  if (!email || !calculatorSlug || !calculationResult) {
    return res.status(400).json({
      status: 'error',
      message: 'All fields (email, calculatorSlug, and calculationResult) are required.'
    });
  }

  // Server-side email format assertion
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide a valid email address.'
    });
  }

  try {
    // Escape objects by rebuilding JSON representations to filter system-level prototypes
    const sanitizedResult = JSON.parse(JSON.stringify(calculationResult));

    const newLead = new Lead({
      email: email.trim().toLowerCase(),
      calculatorSlug: calculatorSlug.trim(),
      calculationResult: sanitizedResult
    });

    await newLead.save();

    // Nodemailer Email Delivery (Asynchronous/Non-blocking)
    const transporter = createMailTransporter();
    if (transporter) {
      // Human-readable titles based on slugs
      const title = calculatorSlug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      const inputRows = Object.entries(sanitizedResult.inputs || {})
        .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
        .join('');

      const outputRows = Object.entries(sanitizedResult.outputs || {})
        .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
        .join('');

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email.trim().toLowerCase(),
        subject: `Your ${title} Report — ToolBox`,
        html: `
          <div style="font-family: sans-serif; color: #334155; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h2 style="color: #0d9488; margin-top: 0;">ToolBox Calculation Certificate</h2>
            <p>Hello,</p>
            <p>Thank you for using ToolBox. Here is your calculation summary for the <strong>${title}</strong>:</p>
            
            <h3 style="color: #475569; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px;">Your Input Parameters</h3>
            <ul>
              ${inputRows || '<li>No inputs provided.</li>'}
            </ul>

            <h3 style="color: #475569; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px;">Calculated Results</h3>
            <ul>
              ${outputRows || '<li>No outputs calculated.</li>'}
            </ul>
            
            <br />
            <hr style="border: 0; border-top: 1px solid #cbd5e1;" />
            <p style="font-size: 11px; color: #64748b;">
              Disclaimer: Calculations are estimates for general information and educational purposes only.
            </p>
          </div>
        `
      };

      transporter.sendMail(mailOptions, (mailErr, info) => {
        if (mailErr) {
          console.error('[Nodemailer Email Sent Error]', mailErr);
        } else {
          console.log('[Nodemailer Email Sent Success]', info.response);
        }
      });
    } else {
      console.warn('[Nodemailer Skip] EMAIL_USER or EMAIL_APP_PASSWORD env variables missing. Skipping SMTP delivery.');
    }

    res.status(201).json({
      status: 'success',
      message: transporter 
        ? 'Your calculation has been saved and emailed to you successfully!'
        : 'Your calculation has been saved successfully!'
    });
  } catch (error) {
    console.error('[Capture Lead Error]', error);
    res.status(500).json({
      status: 'error',
      message: 'An internal error occurred while saving your calculation.'
    });
  }
};
