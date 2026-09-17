import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout.jsx';

// Pages
import Home from './pages/Home.jsx';
import Category from './pages/Category.jsx';
import ToolPage from './pages/ToolPage.jsx';
import LegalPage from './pages/LegalPage.jsx';
import NotFound from './pages/NotFound.jsx';

// Blog & Admin Pages
import BlogList from './pages/blog/BlogList.jsx';
import BlogPostDetail from './pages/blog/BlogPostDetail.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminEditor from './pages/admin/AdminEditor.jsx';

export function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={
          <div class="min-h-[50vh] flex items-center justify-center">
            <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-500"></div>
          </div>
        }>
          <Routes>
            {/* Homepage */}
            <Route path="/" element={<Home />} />

            {/* Legal and Info Pages */}
            <Route path="/about" element={<LegalPage type="about" />} />
            <Route path="/contact" element={<LegalPage type="contact" />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy-policy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />

            {/* Categories Mapping (Supports aliases like pdf-tools -> pdf) */}
            <Route path="/calculators" element={<Category category="calculators" />} />
            <Route path="/finance" element={<Category category="finance" />} />
            <Route path="/fitness" element={<Category category="fitness" />} />
            <Route path="/converters" element={<Category category="converters" />} />
            <Route path="/construction" element={<Category category="construction" />} />
            <Route path="/student" element={<Category category="student" />} />
            <Route path="/pdf-tools" element={<Category category="pdf" />} />
            <Route path="/image-tools" element={<Category category="image" />} />
            <Route path="/tools" element={<Category category="tools" />} />
            <Route path="/games" element={<Category category="games" />} />

            {/* Blog Routes */}
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/category/:categorySlug" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/blog" element={<AdminDashboard />} />
            <Route path="/admin/blog/new" element={<AdminEditor />} />
            <Route path="/admin/blog/edit/:id" element={<AdminEditor />} />

            {/* Dynamic tool route catcher */}
            <Route path="/fitness/:slug" element={<ToolPage />} />
            <Route path="/:slug" element={<ToolPage />} />

            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
