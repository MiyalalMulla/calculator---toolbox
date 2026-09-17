import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { secureHeaders, corsOptions } from './middleware/security.js';
import apiRouter from './routes/api.js';
import { getSitemap, getRobots } from './controllers/seoController.js';
import { injectSeo } from './services/seoInjector.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Set secure headers, cookies, and parse bodies
app.use(secureHeaders());
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json({ limit: '1mb' })); // Limit body sizes to protect server memory
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Sitemap and Robots Routing
app.get('/sitemap.xml', getSitemap);
app.get('/robots.txt', getRobots);

// API Router
app.use('/api', apiRouter);

// Resolve static assets
const clientDistPath = path.join(__dirname, '../client/dist');

// Serve built assets (js, css, images) directly
app.use(express.static(clientDistPath, { index: false }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Catch-All SPA Fallback Router to handle HTML SEO injections
app.get('*', (req, res) => {
  // If request expects HTML, inject meta
  if (req.accepts('html')) {
    const indexPath = path.join(clientDistPath, 'index.html');
    
    // Read the compiled index.html
    fs.readFile(indexPath, 'utf8', async (err, htmlData) => {
      if (err) {
        // Fallback HTML if client dist is not built yet (local dev environment check)
        const devHtml = `
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>ToolBox — Local Dev Server</title>
          </head>
          <body>
            <div id="root"></div>
            <script>
              document.getElementById('root').innerHTML = '<h1>ToolBox Local Server is Active</h1><p>Client build is not compiled yet. Run <code>npm run build</code> inside the <code>client</code> folder, then refresh this page.</p>';
            </script>
          </body>
          </html>
        `;
        return res.send(devHtml);
      }

      try {
        // Inject SEO metadata dynamic headers
        const processedHtml = await injectSeo(req, htmlData);
        res.send(processedHtml);
      } catch (seoErr) {
        res.send(htmlData);
      }
    });
  } else {
    // Return standard 404 for asset files not found
    res.status(404).send('Asset not found');
  }
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error('[Global Server Error]', err);
  
  // Safe user error response - no stacks or system paths exposed
  const status = err.status || 500;
  res.status(status).json({
    status: 'error',
    message: process.env.NODE_ENV === 'production' 
      ? 'An internal error occurred. Please try again later.' 
      : err.message
  });
});

export default app;
