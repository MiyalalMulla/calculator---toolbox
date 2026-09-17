import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { allTools, categoriesMeta } from '../../shared/toolDefinitions/index.js';
import BlogPost from '../models/BlogPost.js';
import { parseMarkdown } from './markdownParser.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = process.env.SITE_URL || 'https://toolbox.com';

// Helper to generate JSON-LD schema objects
const generateToolSchema = (tool) => {
  const catSlug = tool.category === 'pdf' ? 'pdf-tools' : tool.category === 'image' ? 'image-tools' : tool.category;
  const pathPrefix = tool.category === 'fitness' ? '/fitness' : '';
  const itemUrl = `${SITE_URL}${pathPrefix}/${tool.slug}`;
  
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": tool.category.charAt(0).toUpperCase() + tool.category.slice(1),
        "item": `${SITE_URL}/${catSlug}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tool.name,
        "item": itemUrl
      }
    ]
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.name,
    "description": tool.description,
    "url": itemUrl,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All"
  };

  const faqElements = tool.faqs && tool.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": tool.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  return [breadcrumbSchema, appSchema, faqElements].filter(Boolean);
};

// Generates visible pre-rendered HTML to be injected inside the <div id="root"> element
const generateVisibleHTML = (tool) => {
  const catSlug = tool.category === 'pdf' ? 'pdf-tools' : tool.category === 'image' ? 'image-tools' : tool.category;
  const categoryName = tool.category.charAt(0).toUpperCase() + tool.category.slice(1);
  
  // 1. Breadcrumbs
  let html = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
      <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
        <a href="/" class="hover:text-brand-500">Home</a>
        <span>&rsaquo;</span>
        <a href="/${catSlug}" class="hover:text-brand-500">${categoryName}</a>
        <span>&rsaquo;</span>
        <span class="text-slate-600 font-bold">${tool.name}</span>
      </nav>
      
      <div class="space-y-2">
        <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">${tool.name}</h1>
        <p class="text-sm text-slate-500 leading-relaxed max-w-3xl">${tool.description}</p>
      </div>

      <!-- Interactive Calculator Placeholder (to be replaced by React) -->
      <div class="bg-white border border-slate-100 rounded-2xl shadow-lg p-6 sm:p-8 min-h-[350px] flex flex-col items-center justify-center text-center space-y-4">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-500"></div>
        <p class="text-sm text-slate-500 font-semibold">Loading Interactive Tool...</p>
      </div>
  `;

  // 2. Educational content
  if (tool.educationalContent && tool.educationalContent.length > 0) {
    html += `
      <div class="bg-white border border-slate-100 rounded-2xl shadow-md p-6 sm:p-8 space-y-6">
        <h2 class="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2">Reference & Calculation Guide</h2>
    `;
    tool.educationalContent.forEach(section => {
      switch (section.type) {
        case 'intro':
          html += `<p class="text-sm text-slate-600 leading-relaxed font-medium my-3">${section.content}</p>`;
          break;
        case 'formula':
          html += `
            <div class="space-y-3 my-4">
              ${section.title ? `<h3 class="font-bold text-slate-800 text-sm">${section.title}</h3>` : ''}
              <pre class="bg-slate-50 border border-slate-100 rounded-xl p-4 font-mono text-xs sm:text-sm text-slate-800 text-center select-all whitespace-pre-wrap">${section.formula}</pre>
              ${section.variables && section.variables.length > 0 ? `
                <ul class="list-disc list-inside text-xs text-slate-500 space-y-1 pl-2">
                  ${section.variables.map(v => `<li>${v}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          `;
          break;
        case 'table':
          html += `
            <div class="space-y-3 my-5">
              ${section.title ? `<h3 class="font-bold text-slate-800 text-sm">${section.title}</h3>` : ''}
              <div class="overflow-x-auto border border-slate-100 rounded-xl shadow-sm">
                <table class="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr class="bg-slate-50 text-slate-700 font-bold border-b border-slate-100">
                      ${section.headers.map(h => `<th class="p-3 font-semibold">${h}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 text-slate-600">
                    ${section.rows.map(row => `
                      <tr class="hover:bg-slate-50/30 transition-colors">
                        ${row.map(col => `<td class="p-3 font-medium">${col}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
          break;
        case 'example':
          html += `
            <div class="border border-brand-100 bg-brand-50/10 rounded-xl p-4 sm:p-5 my-4 space-y-3">
              ${section.title ? `<h4 class="text-xs font-bold text-brand-700 uppercase tracking-wider">${section.title}</h4>` : ''}
              ${section.inputs ? `
                <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 border-b border-brand-100/50 pb-2 mb-2">
                  ${Object.entries(section.inputs).map(([k, v]) => `<div><strong class="text-slate-700 font-semibold">${k}:</strong> ${v}</div>`).join('')}
                </div>
              ` : ''}
              ${section.steps ? `
                <ol class="list-decimal list-inside text-xs text-slate-500 space-y-1.5 pl-1">
                  ${section.steps.map(step => `<li class="leading-relaxed">${step}</li>`).join('')}
                </ol>
              ` : ''}
              ${section.result ? `
                <div class="pt-2 border-t border-brand-100/50 text-xs font-bold text-slate-700">Result: ${section.result}</div>
              ` : ''}
            </div>
          `;
          break;
        case 'sources':
          html += `
            <div class="mt-6 pt-5 border-t border-slate-100 space-y-2">
              <h4 class="font-bold text-slate-800 text-xs flex items-center gap-1">📚 Official References & Sources</h4>
              <ul class="space-y-1">
                ${section.items.map(item => `
                  <li class="text-xs">
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="text-brand-600 hover:text-brand-700 hover:underline font-semibold">${item.name}</a>
                  </li>
                `).join('')}
              </ul>
            </div>
          `;
          break;
        case 'text':
        default:
          html += `
            <div class="space-y-2.5 my-4">
              ${section.title ? `<h3 class="font-bold text-slate-800 text-sm mt-3">${section.title}</h3>` : ''}
              ${section.paragraphs ? section.paragraphs.map(p => `<p class="text-xs text-slate-500 leading-relaxed">${p}</p>`).join('') : ''}
            </div>
          `;
          break;
      }
    });

    if (tool.disclaimer) {
      html += `
        <div class="bg-slate-50 border border-slate-100 rounded-xl p-4 flex gap-3 text-xs text-slate-500 leading-relaxed shadow-sm mt-6">
          <div>
            <strong class="text-slate-700 font-semibold block mb-0.5">Disclaimer Notice:</strong>
            ${tool.disclaimer}
          </div>
        </div>
      `;
    }

    if (tool.lastUpdated) {
      html += `
        <div class="text-[10px] text-slate-400 text-right mt-2 font-medium italic">
          Verified Content — Last Updated: ${tool.lastUpdated}
        </div>
      `;
    }

    html += `</div>`;
  }

  // 3. FAQ Accordion
  if (tool.faqs && tool.faqs.length > 0) {
    html += `
      <div class="bg-white border border-slate-100 rounded-2xl shadow-md p-6 sm:p-8 space-y-4">
        <h2 class="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2">Frequently Asked Questions</h2>
        <div class="space-y-4">
    `;
    tool.faqs.forEach(faq => {
      html += `
        <div class="space-y-1">
          <h3 class="font-bold text-slate-800 text-xs">${faq.question}</h3>
          <p class="text-xs text-slate-500 leading-relaxed">${faq.answer}</p>
        </div>
      `;
    });
    html += `</div></div>`;
  }

  // 4. Related tools
  const relatedTools = allTools
    .filter(t => t.category === tool.category && t.slug !== tool.slug)
    .slice(0, 5);

  if (relatedTools.length > 0) {
    html += `
      <div class="bg-white border border-slate-100 rounded-xl shadow-md p-5 space-y-4">
        <h3 class="font-bold text-slate-800 text-sm border-b border-slate-50 pb-2">Related Tools</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
    `;
    relatedTools.forEach(t => {
      const toolLink = t.category === 'fitness' ? `/fitness/${t.slug}` : `/${t.slug}`;
      html += `
        <a href="${toolLink}" class="block p-3 rounded-xl border border-slate-50 hover:bg-slate-50 text-xs font-semibold text-slate-700 truncate">
          ${t.name}
        </a>
      `;
    });
    html += `</div></div>`;
  }

  html += `</div>`;
  return html;
};

// Main dynamic SEO injector
export const injectSeo = async (req, htmlContent) => {
  const urlPath = req.path.replace(/^\/|\/$/g, ''); // strip leading/trailing slashes
  
  let title = "Free Online Calculators, Converters & Tools | ToolBox";
  let description = "Use free online calculators, unit converters, financial calculators, construction tools, PDF tools and more.";
  let canonicalUrl = `${SITE_URL}${req.path}`;
  let schemaString = '';
  let visibleContent = '';

  // Resolve tool slug from last path segment (handles prefix like /fitness/bmi-calculator)
  const pathSegments = urlPath.split('/');
  const lastSegment = pathSegments[pathSegments.length - 1];

  // 1. Check if route is a Blog Article (/blog/:slug)
  if (pathSegments[0] === 'blog' && pathSegments.length === 2) {
    const articleSlug = pathSegments[1];
    try {
      const post = await BlogPost.findOne({
        slug: articleSlug,
        status: 'published',
        publishedAt: { $lte: new Date() }
      }).lean();

      if (post) {
        title = post.seoTitle || `${post.title} | ToolBox`;
        description = post.seoDescription || post.excerpt;
        canonicalUrl = `${SITE_URL}/blog/${post.slug}`;

        // Generate JSON-LD Breadcrumbs & Article schema
        const breadcrumbSchema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": SITE_URL
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Blog",
              "item": `${SITE_URL}/blog`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": post.title,
              "item": canonicalUrl
            }
          ]
        };

        const articleSchema = {
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          "headline": post.title,
          "description": post.excerpt,
          "datePublished": post.publishedAt,
          "dateModified": post.updatedAt,
          "author": {
            "@type": "Person",
            "name": post.author || "Admin"
          }
        };

        schemaString = `<script type="application/ld+json">${JSON.stringify([breadcrumbSchema, articleSchema])}</script>`;

        // Parse Markdown Content
        const parsedBodyHtml = parseMarkdown(post.content);

        // Render Sources list if available
        let sourcesHtml = '';
        if (post.sources && post.sources.length > 0) {
          sourcesHtml = `
            <div class="mt-6 border-t border-slate-100 pt-4">
              <h4 class="font-bold text-slate-800 text-xs mb-2">Sources & References</h4>
              <ul class="space-y-1">
                ${post.sources.map(src => `
                  <li>
                    <a href="${src.url}" target="_blank" rel="noopener noreferrer" class="text-brand-600 hover:underline text-xs">${src.title}</a>
                  </li>
                `).join('')}
              </ul>
            </div>
          `;
        }

        // Render Related Calculators if configured
        let calculatorsHtml = '';
        if (post.relatedCalculators && post.relatedCalculators.length > 0) {
          calculatorsHtml = `
            <div class="mt-8 border-t border-slate-100 pt-6">
              <h4 class="font-bold text-slate-800 text-sm mb-4">Related Calculators</h4>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                ${post.relatedCalculators.map(slug => {
                  const targetTool = allTools.find(t => t.slug === slug);
                  if (!targetTool) return '';
                  const pathPrefix = targetTool.category === 'fitness' ? '/fitness' : '';
                  return `
                    <a href="${pathPrefix}/${targetTool.slug}" class="block p-3 rounded-card border border-slate-100 hover:bg-slate-50/50 text-xs font-semibold text-slate-700 text-center truncate">
                      ${targetTool.name}
                    </a>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }

        // Render Disclaimer
        let disclaimerHtml = '';
        if (post.disclaimer) {
          disclaimerHtml = `
            <div class="bg-slate-50/50 border border-slate-100 rounded-card p-4 text-[10px] text-slate-400 leading-relaxed mt-6">
              ${post.disclaimer}
            </div>
          `;
        }

        // Combine into visible HTML template
        visibleContent = `
          <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
            <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
              <a href="/">Home</a>
              <span>&rsaquo;</span>
              <a href="/blog">Blog</a>
              <span>&rsaquo;</span>
              <span class="text-slate-600 font-bold">${post.title}</span>
            </nav>

            <article class="space-y-6">
              <div class="space-y-3">
                <span class="inline-block px-2.5 py-0.5 bg-brand-50 text-brand-600 text-[10px] font-bold rounded-full uppercase tracking-wider">${post.category}</span>
                <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] leading-tight">${post.title}</h1>
                <p class="text-xs text-slate-400 font-medium">Published: ${new Date(post.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} | By: ${post.author || 'Admin'}</p>
              </div>

              ${post.featuredImage ? `<img src="${post.featuredImage}" alt="${post.title}" class="w-full h-auto rounded-3xl object-cover shadow-sm my-6" />` : ''}

              <div class="prose prose-slate max-w-none text-xs text-slate-600 leading-relaxed space-y-4">
                ${parsedBodyHtml}
              </div>

              ${sourcesHtml}
              ${calculatorsHtml}
              ${disclaimerHtml}
            </article>
          </div>
        `;
      }
    } catch (dbErr) {
      console.error('[SEO Blog Injector Error]', dbErr);
    }
  }
  // 2. Check if route is Category page for blog (/blog/category/:categorySlug)
  else if (pathSegments[0] === 'blog' && pathSegments[1] === 'category' && pathSegments.length === 3) {
    const categorySlug = pathSegments[2];
    const categoryName = categorySlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    title = `${categoryName} Financial Guides | ToolBox`;
    description = `Browse the latest guides, articles, and tax updates on ${categoryName} at ToolBox.`;
    
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": SITE_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${SITE_URL}/blog`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": categoryName,
          "item": canonicalUrl
        }
      ]
    };
    schemaString = `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`;

    visibleContent = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
        <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
          <a href="/">Home</a>
          <span>&rsaquo;</span>
          <a href="/blog">Blog</a>
          <span>&rsaquo;</span>
          <span class="text-slate-600 font-bold">${categoryName}</span>
        </nav>
        <div class="bg-white border border-slate-100 rounded-3xl shadow-lg p-6 sm:p-10">
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">${categoryName} Guides</h1>
          <p class="text-sm text-slate-500 leading-relaxed mt-2">Latest guidelines, banking updates and advice relating to ${categoryName}.</p>
        </div>
      </div>
    `;
  }
  // 3. Check if route is General Blog page (/blog)
  else if (urlPath === 'blog') {
    title = "Financial Guides & Latest Updates | ToolBox";
    description = "Practical guides about EMI, loans, home loans, government rules, taxes, investments, banking and other useful financial topics.";
    
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": SITE_URL
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${SITE_URL}/blog`
        }
      ]
    };
    schemaString = `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`;

    visibleContent = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
        <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-400 select-none">
          <a href="/">Home</a>
          <span>&rsaquo;</span>
          <span class="text-slate-600 font-bold">Blog</span>
        </nav>
        <div class="bg-white border border-slate-100 rounded-3xl shadow-lg p-6 sm:p-10">
          <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">Financial Guides & Latest Updates</h1>
          <p class="text-sm text-slate-500 leading-relaxed mt-2">Practical guides about EMI, loans, home loans, government rules, taxes, investments, banking and other useful financial topics.</p>
        </div>
      </div>
    `;
  }
  // 4. Default: Standard tools & categories
  else {
    const tool = allTools.find(t => t.slug === lastSegment);
    if (tool) {
      const pathPrefix = tool.category === 'fitness' ? '/fitness' : '';
      canonicalUrl = `${SITE_URL}${pathPrefix}/${tool.slug}`;
      title = tool.seoTitle || `${tool.name} — Free Online Tool | ToolBox`;
      description = tool.seoDescription || tool.description;
      schemaString = `<script type="application/ld+json">${JSON.stringify(generateToolSchema(tool))}</script>`;
      visibleContent = generateVisibleHTML(tool);
    } else {
      const categoryKey = urlPath === 'pdf-tools' ? 'pdf' : urlPath === 'image-tools' ? 'image' : urlPath;
      const category = categoriesMeta[categoryKey];
      if (category) {
        title = category.seoTitle || `${category.title} | ToolBox`;
        description = category.seoDescription || category.description;
        
        const breadcrumbSchema = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": SITE_URL
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": category.name,
              "item": `${SITE_URL}/${urlPath}`
            }
          ]
        };
        schemaString = `<script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`;
        
        visibleContent = `
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 font-sans">
            <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <a href="/">Home</a>
              <span>&rsaquo;</span>
              <span class="text-slate-600 font-bold">${category.name}</span>
            </nav>
            <div class="bg-white border border-slate-100 rounded-3xl shadow-lg p-6 sm:p-10">
              <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">${category.title}</h1>
              <p class="text-sm text-slate-500 leading-relaxed mt-2">${category.description}</p>
            </div>
          </div>
        `;
      }
    }
  }
  
  let injectedHtml = htmlContent;

  // Replace Title
  if (injectedHtml.includes('<title>')) {
    injectedHtml = injectedHtml.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  } else {
    injectedHtml = injectedHtml.replace('</head>', `<title>${title}</title></head>`);
  }

  // Inject Meta Description and JSON-LD schema
  const metaTags = `
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    ${schemaString}
  `;
  injectedHtml = injectedHtml.replace('</head>', `${metaTags}</head>`);

  // Inject the actual pre-rendered visible HTML into the <div id="root"> element
  if (visibleContent) {
    injectedHtml = injectedHtml.replace('<div id="root"></div>', `<div id="root">${visibleContent}</div>`);
  }

  return injectedHtml;
};
