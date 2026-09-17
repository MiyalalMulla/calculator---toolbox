import app from '../server/app.js';
import mongoose from '../server/node_modules/mongoose/index.js';
import BlogPost from '../server/models/BlogPost.js';
import Admin from '../server/models/Admin.js';
import { parseMarkdown } from '../server/services/markdownParser.js';
import bcrypt from 'bcryptjs';

const TEST_PORT = 5099;
let rawUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/toolbox-test';
if (rawUri.includes('localhost')) {
  rawUri = rawUri.replace('localhost', '127.0.0.1');
}
const TEST_MONGO_URI = rawUri;

let server;
let adminCookie = '';
let csrfToken = '';
let createdDraftId = '';
let createdPubId = '';

const assert = (name, condition, details = '') => {
  if (condition) {
    console.log(`\x1b[32m[PASS]\x1b[0m ${name}`);
  } else {
    console.error(`\x1b[31m[FAIL]\x1b[0m ${name}`);
    if (details) console.error(`       Details: ${details}`);
    throw new Error(`Test failed: ${name}`);
  }
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function runTests() {
  console.log('\n=======================================');
  console.log('       RUNNING BLOG CMS INTEGRATION    ');
  console.log('=======================================\n');

  try {
    // 1. Setup Test Database Connection
    await mongoose.connect(TEST_MONGO_URI);
    await mongoose.connection.db.dropDatabase();

    // 2. Seed Test Administrator
    const username = 'testadmin';
    const password = 'testpassword123';
    const passwordHash = await bcrypt.hash(password, 12);
    await Admin.create({ username, passwordHash });
    console.log('[Setup] Test database connected and admin seeded.');

    // 3. Spin up local test Express server
    server = app.listen(TEST_PORT);
    const baseUrl = `http://localhost:${TEST_PORT}`;
    console.log(`[Setup] Express test server listening on port ${TEST_PORT}`);

    // --- TEST 1: Unauthenticated Admin API Access Block ---
    const unauthRes = await fetch(`${baseUrl}/api/admin/blog`, { method: 'GET' });
    assert(
      'Unauthorized admin GET request is blocked',
      unauthRes.status === 401,
      `Expected 401, got ${unauthRes.status}`
    );

    // --- TEST 2: Admin Login Rate Limiting and Success ---
    const loginRes = await fetch(`${baseUrl}/api/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    assert('Admin login returns 200 OK', loginRes.status === 200);

    const loginData = await loginRes.json();
    csrfToken = loginData.csrfToken;
    assert('Login response returns a valid CSRF token', typeof csrfToken === 'string' && csrfToken.length > 0);

    // Capture HTTP-Only Cookie
    const rawCookies = loginRes.headers.get('set-cookie');
    assert('Login response sets authentication cookie', !!rawCookies);
    adminCookie = rawCookies.split(';')[0]; // Extract token=xxx

    // --- TEST 3: Authenticated Admin Get Token Check ---
    const checkRes = await fetch(`${baseUrl}/api/admin/auth/check`, {
      method: 'GET',
      headers: { 'Cookie': adminCookie }
    });
    assert('Token validity check returns 200 OK', checkRes.status === 200);

    // --- TEST 4: Create Draft BlogPost ---
    const draftPayload = {
      title: 'Draft Post Title',
      slug: 'draft-post-slug',
      excerpt: 'This is a draft excerpt description.',
      content: '# Hello World\nThis is draft markdown.',
      category: 'financial-guides',
      status: 'draft',
      publishedAt: new Date(),
      sources: [{ title: 'Source Name', url: 'https://source.url' }]
    };

    const createDraftRes = await fetch(`${baseUrl}/api/admin/blog`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': adminCookie,
        'X-CSRF-Token': csrfToken
      },
      body: JSON.stringify(draftPayload)
    });
    assert('Create Draft Blog Post returns 201 Created', createDraftRes.status === 201);
    const draftData = await createDraftRes.json();
    createdDraftId = draftData.post._id;

    // --- TEST 5: Public API Excludes Drafts ---
    const pubListRes1 = await fetch(`${baseUrl}/api/blog`);
    const pubListData1 = await pubListRes1.json();
    const draftInList = pubListData1.posts.find(p => p.slug === 'draft-post-slug');
    assert('Draft post is excluded from public blog listing list', !draftInList);

    // --- TEST 6: Public Detail API Blocks Draft Access ---
    const pubDetailRes1 = await fetch(`${baseUrl}/api/blog/draft-post-slug`);
    assert(
      'Public lookup of draft slug returns 404 Not Found',
      pubDetailRes1.status === 404,
      `Expected 404, got ${pubDetailRes1.status}`
    );

    // --- TEST 7: Sitemap.xml Excludes Drafts ---
    const sitemapRes1 = await fetch(`${baseUrl}/sitemap.xml`);
    const sitemapText1 = await sitemapRes1.text();
    assert(
      'Sitemap XML excludes draft article URL',
      !sitemapText1.includes('/blog/draft-post-slug')
    );

    // --- TEST 8: Create Scheduled Future Post ---
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const scheduledPayload = {
      title: 'Scheduled Article Title',
      slug: 'scheduled-post-slug',
      excerpt: 'This is a scheduled post.',
      content: '# Scheduled content',
      category: 'emi-loans',
      status: 'scheduled',
      publishedAt: tomorrow
    };

    const createSchedRes = await fetch(`${baseUrl}/api/admin/blog`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': adminCookie,
        'X-CSRF-Token': csrfToken
      },
      body: JSON.stringify(scheduledPayload)
    });
    assert('Create Scheduled Post returns 201 Created', createSchedRes.status === 201);

    // --- TEST 9: Public Listing Excludes Scheduled Posts ---
    const pubListRes2 = await fetch(`${baseUrl}/api/blog`);
    const pubListData2 = await pubListRes2.json();
    const schedInList = pubListData2.posts.find(p => p.slug === 'scheduled-post-slug');
    assert('Scheduled post is excluded from public blog listing list', !schedInList);

    // --- TEST 10: Create Published Post ---
    const pubPayload = {
      title: 'Published Article Title',
      slug: 'published-post-slug',
      excerpt: 'This is an indexable published article.',
      content: '## Guide\nThis is published **markdown** body.',
      category: 'home-loans',
      status: 'published',
      publishedAt: new Date()
    };

    const createPubRes = await fetch(`${baseUrl}/api/admin/blog`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': adminCookie,
        'X-CSRF-Token': csrfToken
      },
      body: JSON.stringify(pubPayload)
    });
    assert('Create Published Post returns 201 Created', createPubRes.status === 201);
    const pubData = await createPubRes.json();
    createdPubId = pubData.post._id;

    // --- TEST 11: Public Listing Includes Published Posts ---
    const pubListRes3 = await fetch(`${baseUrl}/api/blog`);
    const pubListData3 = await pubListRes3.json();
    const pubInList = pubListData3.posts.find(p => p.slug === 'published-post-slug');
    assert('Published post is included in public listing list', !!pubInList);

    // --- TEST 12: Public Detail Lookup Succeeds ---
    const pubDetailRes2 = await fetch(`${baseUrl}/api/blog/published-post-slug`);
    assert('Public lookup of published article returns 200 OK', pubDetailRes2.status === 200);

    // --- TEST 13: Sitemap.xml Includes Published Articles ---
    const sitemapRes2 = await fetch(`${baseUrl}/sitemap.xml`);
    const sitemapText2 = await sitemapRes2.text();
    assert(
      'Sitemap XML contains published article URL',
      sitemapText2.includes('/blog/published-post-slug')
    );
    assert(
      'Sitemap XML contains blog category landing pages',
      sitemapText2.includes('/blog/category/home-loans')
    );

    // --- TEST 14: CSRF Header Validation Check ---
    const mutateUnsafeRes = await fetch(`${baseUrl}/api/admin/blog/${createdPubId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Cookie': adminCookie
        // Missing X-CSRF-Token header
      },
      body: JSON.stringify({ title: 'Hacked Title' })
    });
    assert(
      'Mutation requests without valid CSRF header are blocked with 403 Forbidden',
      mutateUnsafeRes.status === 403,
      `Expected 403, got ${mutateUnsafeRes.status}`
    );

    // --- TEST 15: Markdown Render and XSS Sanitization Check ---
    const xssPayload = `
      # Title
      <script>alert("XSS")</script>
      [Harmful link](javascript:alert("XSS"))
      [Normal link](https://safe.url)
    `;
    const parsedHtml = parseMarkdown(xssPayload);
    assert(
      'Markdown parser escapes script element tags',
      !parsedHtml.includes('<script>') && parsedHtml.includes('&lt;script&gt;'),
      `Got HTML: ${parsedHtml}`
    );
    assert(
      'Markdown parser blocks javascript URI protocol injection in anchor link targets',
      !parsedHtml.includes('href="javascript:'),
      `Got HTML: ${parsedHtml}`
    );
    assert(
      'Markdown parser preserves safe relative/absolute links',
      parsedHtml.includes('href="https://safe.url"'),
      `Got HTML: ${parsedHtml}`
    );

    console.log('\n\x1b[32m=======================================');
    console.log('    ALL BLOG INTEGRATION TESTS PASSED  ');
    console.log('=======================================\x1b[0m\n');

  } catch (err) {
    console.error('\n\x1b[31m=======================================');
    console.log('         TEST RUNNER ERROR OCCURRED    ');
    console.log('=======================================\x1b[0m');
    console.error(err);
    process.exit(1);
  } finally {
    // 4. Cleanup & Close Connections
    if (server) {
      server.close(() => {
        console.log('[Cleanup] Test server listener closed.');
      });
    }
    await mongoose.disconnect();
    console.log('[Cleanup] Test database connection closed.');
  }
}

runTests();
