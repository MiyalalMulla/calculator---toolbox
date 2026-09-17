/**
 * ToolBox SEO HTML Pre-rendering Verification Test
 * Directly tests the seoInjector service to ensure that the initial raw HTML response
 * contains all critical semantic content for web crawlers before JS execution.
 */

import { injectSeo } from '../../server/services/seoInjector.js';

let passedTests = 0;
let failedTests = 0;

const assert = (name, condition, errorDetails = '') => {
  if (condition) {
    passedTests++;
    console.log(`\x1b[32m[PASS]\x1b[0m ${name}`);
  } else {
    failedTests++;
    console.error(`\x1b[31m[FAIL]\x1b[0m ${name}`);
    if (errorDetails) {
      console.error(`       Details: ${errorDetails}`);
    }
  }
};

const runSeoTests = async () => {
  console.log('\n=======================================');
  console.log('       RUNNING RAW HTML SEO TESTS      ');
  console.log('=======================================\n');

  // Base mock index.html template from Vite
  const mockHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Default Title</title>
    </head>
    <body>
      <div id="root"></div>
    </body>
    </html>
  `;

  // Core slugs to test
  const testSlugs = [
    { slug: 'percentage-calculator', name: 'Percentage Calculator' },
    { slug: 'age-calculator', name: 'Age Calculator' },
    { slug: 'bmi-calculator', name: 'BMI Calculator' },
    { slug: 'emi-calculator', name: 'EMI Calculator' },
    { slug: 'sip-calculator', name: 'SIP Calculator' },
    { slug: 'compound-interest-calculator', name: 'Compound Interest Calculator' },
    { slug: 'salary-calculator', name: 'Salary Calculator' },
    { slug: 'gst-calculator', name: 'GST Calculator' },
    { slug: 'income-tax-calculator', name: 'Income Tax Calculator' },
    { slug: 'kg-to-lbs', name: 'KG to LBS Converter' },
    { slug: 'cm-to-inches', name: 'CM to Inches Converter' },
    { slug: 'celsius-to-fahrenheit', name: 'Celsius to Fahrenheit Converter' },
    { slug: 'paint-calculator', name: 'Paint Calculator' },
    { slug: 'gpa-calculator', name: 'GPA Calculator' }
  ];

  for (const { slug, name } of testSlugs) {
    const mockReq = { path: `/${slug}`, accepts: () => true };
    
    // Inject SEO metadata
    const resultHtml = await injectSeo(mockReq, mockHtml);

    // Assertions
    assert(
      `SEO Raw HTML for /${slug} has title`,
      resultHtml.includes('<title>') && resultHtml.includes(name),
      `Missing title or tool name in title tags.`
    );

    assert(
      `SEO Raw HTML for /${slug} contains meta description`,
      resultHtml.includes('<meta name="description"'),
      `Missing meta description tag.`
    );

    assert(
      `SEO Raw HTML for /${slug} contains canonical URL link`,
      resultHtml.includes('<link rel="canonical"'),
      `Missing canonical link element.`
    );

    assert(
      `SEO Raw HTML for /${slug} contains visible H1 header`,
      resultHtml.includes(`<h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">${name}</h1>`),
      `H1 header matching "${name}" was not found inside visible markup.`
    );

    assert(
      `SEO Raw HTML for /${slug} contains JSON-LD structured schema`,
      resultHtml.includes('application/ld+json'),
      `Missing application/ld+json script block.`
    );

    assert(
      `SEO Raw HTML for /${slug} contains Breadcrumb markup`,
      resultHtml.includes('Home') && resultHtml.includes(name),
      `Missing visible breadcrumb tags.`
    );

    // Calculators have FAQs
    if (slug === 'emi-calculator' || slug === 'percentage-calculator') {
      assert(
        `SEO Raw HTML for /${slug} contains visible FAQs section`,
        resultHtml.includes('Frequently Asked Questions'),
        `Missing visible FAQs header.`
      );
    }
  }

  console.log('\n=======================================');
  console.log('             SEO TESTS SUMMARY          ');
  console.log('=======================================');
  console.log(`Passed: \x1b[32m${passedTests}\x1b[0m`);
  console.log(`Failed: \x1b[31m${failedTests}\x1b[0m`);
  console.log('=======================================\n');

  if (failedTests > 0) {
    process.exit(1);
  }
};

await runSeoTests();
