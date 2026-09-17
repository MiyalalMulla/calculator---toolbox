import { allTools, categoriesMeta } from '../../shared/toolDefinitions/index.js';
import BlogPost from '../models/BlogPost.js';

const SITE_URL = process.env.SITE_URL || 'https://toolbox.com';

const blogCategories = [
  'emi-loans',
  'home-loans',
  'personal-loans',
  'car-bike-loans',
  'rbi-government-rules',
  'income-tax-gst',
  'sip-investments',
  'banking-credit',
  'court-cases-consumer-rights',
  'financial-guides'
];

// Generate sitemap.xml dynamically (async to fetch from MongoDB)
export const getSitemap = async (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.header('Content-Encoding', 'UTF-8');

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // 1. Add Homepage
  xml += `  <url>\n`;
  xml += `    <loc>${SITE_URL}</loc>\n`;
  xml += `    <changefreq>daily</changefreq>\n`;
  xml += `    <priority>1.0</priority>\n`;
  xml += `  </url>\n`;

  // 2. Add Category Pages
  Object.keys(categoriesMeta).forEach(catKey => {
    const slug = catKey === 'pdf' ? 'pdf-tools' : catKey === 'image' ? 'image-tools' : catKey;
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}/${slug}</loc>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
  });

  // 3. Add Tool Pages
  allTools.forEach(tool => {
    const pathPrefix = tool.category === 'fitness' ? '/fitness' : '';
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}${pathPrefix}/${tool.slug}</loc>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.6</priority>\n`;
    xml += `  </url>\n`;
  });

  // 4. Add Public Blog Main Directory
  xml += `  <url>\n`;
  xml += `    <loc>${SITE_URL}/blog</loc>\n`;
  xml += `    <changefreq>daily</changefreq>\n`;
  xml += `    <priority>0.8</priority>\n`;
  xml += `  </url>\n`;

  // 5. Add Blog Category Pages
  blogCategories.forEach(catSlug => {
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}/blog/category/${catSlug}</loc>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.7</priority>\n`;
    xml += `  </url>\n`;
  });

  // 6. Add Dynamic Published Blog Post Pages from MongoDB
  try {
    const posts = await BlogPost.find({
      status: 'published',
      publishedAt: { $lte: new Date() }
    }).select('slug').lean();

    posts.forEach(post => {
      xml += `  <url>\n`;
      xml += `    <loc>${SITE_URL}/blog/${post.slug}</loc>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.6</priority>\n`;
      xml += `  </url>\n`;
    });
  } catch (err) {
    console.error('[Sitemap Blog Fetch Error]', err);
  }

  // 7. Add Legal Pages
  const legalPages = ['about', 'contact', 'privacy-policy', 'terms', 'disclaimer'];
  legalPages.forEach(page => {
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}/${page}</loc>\n`;
    xml += `    <changefreq>yearly</changefreq>\n`;
    xml += `    <priority>0.3</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>`;
  res.send(xml);
};

// Generate robots.txt dynamically (disallow admin indexes)
export const getRobots = (req, res) => {
  res.header('Content-Type', 'text/plain');
  
  let txt = `User-agent: *\n`;
  txt += `Allow: /\n`;
  txt += `Disallow: /api/\n`;
  txt += `Disallow: /admin/\n`;
  txt += `Disallow: /admin/*\n`;
  txt += `Sitemap: ${SITE_URL}/sitemap.xml\n`;
  
  res.send(txt);
};
