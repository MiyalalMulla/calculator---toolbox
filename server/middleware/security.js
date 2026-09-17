import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

// Rate Limiting to prevent brute-force and DDoS
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  }
});

// CORS Configurations
export const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
};

// Security Headers utilizing Helmet with AdSense-friendly CSP
export const secureHeaders = () => {
  return helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'", // Needed for some canvas/PDF client parsing
          "https://pagead2.googlesyndication.com",
          "https://adservice.google.com",
          "https://adservice.google.co.in",
          "https://tpc.googlesyndication.com"
        ],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://fonts.googleapis.com"
        ],
        fontSrc: [
          "'self'",
          "https://fonts.gstatic.com",
          "data:"
        ],
        imgSrc: [
          "'self'",
          "data:",
          "https://pagead2.googlesyndication.com",
          "https://tpc.googlesyndication.com",
          "https://googleads.g.doubleclick.net"
        ],
        frameSrc: [
          "'self'",
          "https://googleads.g.doubleclick.net",
          "https://pagead2.googlesyndication.com",
          "https://tpc.googlesyndication.com"
        ],
        connectSrc: [
          "'self'",
          "https://pagead2.googlesyndication.com",
          "http://localhost:5000",
          "https://adservice.google.com"
        ]
      }
    },
    crossOriginEmbedderPolicy: false, // Turn off to allow loading client-side frames/images easily
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' }
  });
};
