import express from 'express';
import { allTools, categoriesMeta } from '../../shared/toolDefinitions/index.js';
import Tool from '../models/Tool.js';
import SiteConfig from '../models/SiteConfig.js';
import { apiLimiter } from '../middleware/security.js';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Controllers & Middlewares
import { loginAdmin, logoutAdmin, checkAuth } from '../controllers/adminController.js';
import { getBlogPosts, getBlogPostBySlug, getAdminBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost } from '../controllers/blogController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { captureLead, leadLimiter } from '../controllers/leadController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadPath = path.join(__dirname, '../../uploads');

// Strict Rate Limiting for Admin Logins
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 5, // 5 requests max
  message: { status: 429, message: 'Too many login attempts. Please try again after 15 minutes.' }
});

// Configure Multer for Featured Images Upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, 'featured-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Max 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const mimeType = allowedTypes.test(file.mimetype);
    const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());

    if (mimeType && extName) {
      return cb(null, true);
    }
    cb(new Error('Only images (jpg, jpeg, png, gif, webp) are allowed.'));
  }
});

const router = express.Router();

// Health Check
router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date(), service: 'ToolBox API' });
});

// Get all tools from registry (optionally merged with DB status if available)
router.get('/tools', async (req, res) => {
  try {
    // Attempt to merge with DB settings if connected
    const dbTools = await Tool.find({ isActive: true }).select('slug affiliateProductLink affiliateProductName customSeoTitle customSeoDescription').lean().catch(() => null);
    
    if (!dbTools) {
      return res.json(allTools);
    }

    const mergedTools = allTools.map(localTool => {
      const dbMatch = dbTools.find(d => d.slug === localTool.slug);
      if (dbMatch) {
        return {
          ...localTool,
          affiliateProductLink: dbMatch.affiliateProductLink || '',
          affiliateProductName: dbMatch.affiliateProductName || '',
          seoTitle: dbMatch.customSeoTitle || localTool.seoTitle,
          seoDescription: dbMatch.customSeoDescription || localTool.seoDescription
        };
      }
      return localTool;
    });

    res.json(mergedTools);
  } catch (err) {
    // Fail-safe to registry
    res.json(allTools);
  }
});

// Get Categories
router.get('/categories', (req, res) => {
  res.json(categoriesMeta);
});

// Get System Feature Flags Config (combines Env and DB settings)
router.get('/config', async (req, res) => {
  const defaults = {
    ADS_ENABLED: process.env.ADS_ENABLED === 'true',
    AFFILIATE_ENABLED: process.env.AFFILIATE_ENABLED === 'true',
    ANALYTICS_ENABLED: process.env.ANALYTICS_ENABLED === 'true',
    ADSENSE_CLIENT_ID: process.env.ADSENSE_CLIENT_ID || ''
  };

  try {
    const dbConfigs = await SiteConfig.find({}).lean().catch(() => null);
    if (dbConfigs && dbConfigs.length > 0) {
      dbConfigs.forEach(conf => {
        if (conf.key in defaults) {
          defaults[conf.key] = conf.value === 'true' || conf.value === true;
        }
      });
    }
  } catch (err) {
    // Ignore error, return env defaults
  }

  res.json(defaults);
});

// Contact Route (Rate limited to block abuse/spam)
router.post('/contact', apiLimiter, (req, res) => {
  const { name, email, message } = req.body;

  // Simple inputs validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields (name, email, message) are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  // Safe logs
  console.log(`[Contact Submission] Name: ${name.replace(/\r?\n|\r/g, '')}, Email: ${email.replace(/\r?\n|\r/g, '')}`);
  
  // Future email trigger (e.g. NodeMailer / SendGrid) can be hooked here.
  
  res.json({ success: true, message: 'Your message has been received. We will get back to you shortly!' });
});

// ==========================================
// BLOG PUBLIC ROUTES
// ==========================================
router.get('/blog', getBlogPosts);
router.get('/blog/:slug', getBlogPostBySlug);

// ==========================================
// ADMIN AUTH ROUTES
// ==========================================
router.post('/admin/auth/login', loginLimiter, loginAdmin);
router.post('/admin/auth/logout', logoutAdmin);
router.get('/admin/auth/check', protectAdmin, checkAuth);

// ==========================================
// ADMIN BLOG CRUD ROUTES
// ==========================================
router.get('/admin/blog', protectAdmin, getAdminBlogPosts);
router.post('/admin/blog', protectAdmin, createBlogPost);
router.put('/admin/blog/:id', protectAdmin, updateBlogPost);
router.delete('/admin/blog/:id', protectAdmin, deleteBlogPost);

// ==========================================
// ADMIN MEDIA UPLOAD ROUTE
// ==========================================
router.post('/admin/media/upload', protectAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ status: 'error', message: 'No file uploaded.' });
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ status: 'success', imageUrl });
});

// ==========================================
// PUBLIC LEAD CAPTURE ROUTE
// ==========================================
router.post('/leads', leadLimiter, captureLead);

export default router;
