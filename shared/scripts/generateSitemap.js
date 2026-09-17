/**
 * ToolBox XML Sitemap Generator
 * Compiles static pages, categories, and dynamically registered tools into client/public/sitemap.xml.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { allTools, toolsByCategory } from '../toolDefinitions/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://toolbox.com';

const generateSitemap = () => {
  console.log('Generating sitemap.xml...');

  const staticPages = [
    { path: '', changefreq: 'daily', priority: '1.0' },
    { path: '/privacy-policy', changefreq: 'monthly', priority: '0.3' },
    { path: '/terms', changefreq: 'monthly', priority: '0.3' },
    { path: '/disclaimer', changefreq: 'monthly', priority: '0.3' },
    { path: '/contact', changefreq: 'monthly', priority: '0.5' },
    { path: '/about', changefreq: 'monthly', priority: '0.5' }
  ];

  const categoryPages = Object.keys(toolsByCategory).map(cat => ({
    path: `/${cat}`,
    changefreq: 'daily',
    priority: '0.8'
  }));

  const toolPages = allTools.map(tool => ({
    path: `/${tool.slug}`,
    changefreq: 'weekly',
    priority: '0.7'
  }));

  const allPages = [...staticPages, ...categoryPages, ...toolPages];

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  allPages.forEach(page => {
    xml += '  <url>\n';
    xml += `    <loc>${BASE_URL}${page.path}</loc>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += '  </url>\n';
  });

  xml += '</urlset>\n';

  const outputPath = path.resolve(__dirname, '../../client/public/sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');

  console.log(`Sitemap generated successfully at: ${outputPath}`);
};

generateSitemap();
