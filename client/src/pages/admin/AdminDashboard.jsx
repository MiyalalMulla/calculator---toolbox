import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Edit2, Eye, Trash2, LogOut, CheckCircle, Clock, FileText, Calendar, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [csrfToken, setCsrfToken] = useState('');

  // Stats
  const [stats, setStats] = useState({ total: 0, drafts: 0, scheduled: 0, published: 0 });

  useEffect(() => {
    const token = sessionStorage.getItem('csrfToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    setCsrfToken(token);
    fetchAdminPosts();
  }, [navigate]);

  const fetchAdminPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/blog');
      if (res.status === 401) {
        navigate('/admin/login');
        return;
      }
      const data = await res.json();
      if (data.status === 'success') {
        const allPosts = data.posts || [];
        setPosts(allPosts);
        
        // Calculate Stats
        const now = new Date();
        const drafts = allPosts.filter(p => p.status === 'draft').length;
        const published = allPosts.filter(p => p.status === 'published' && new Date(p.publishedAt) <= now).length;
        const scheduled = allPosts.filter(p => p.status === 'scheduled' || (p.status === 'published' && new Date(p.publishedAt) > now)).length;

        setStats({
          total: allPosts.length,
          drafts,
          scheduled,
          published
        });
      } else {
        setError(data.message || 'Failed to fetch dashboard content.');
      }
    } catch (err) {
      setError('Could not connect to the database.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
      sessionStorage.clear();
      navigate('/admin/login');
    } catch (err) {
      navigate('/admin/login');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to delete this article? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/blog/${id}`, {
        method: 'DELETE',
        headers: {
          'X-CSRF-Token': csrfToken
        }
      });
      const data = await res.json();
      if (data.status === 'success') {
        fetchAdminPosts();
      } else {
        alert(data.message || 'Failed to delete post.');
      }
    } catch (err) {
      alert('Network error. Could not delete post.');
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(`/api/admin/blog/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await res.json();
      if (data.status === 'success') {
        fetchAdminPosts();
      } else {
        alert(data.message || 'Failed to toggle publish status.');
      }
    } catch (err) {
      alert('Error updating article status.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Top bar header controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Blog CMS Dashboard</h1>
            <p className="text-xs text-slate-400 mt-1">Manage guides, schedule rules, and track articles.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/blog/new"
              className="inline-flex items-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-premium transition"
            >
              <Plus className="h-4 w-4" /> New Article
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-600 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-100 transition"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>

        {/* CMS Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 select-none">
          
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="h-10 w-10 bg-brand-50 rounded-xl flex items-center justify-center text-brand-500 shrink-0">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Articles</span>
              <span className="text-lg font-extrabold text-slate-800">{stats.total}</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="h-10 w-10 bg-green-50 rounded-xl flex items-center justify-center text-green-500 shrink-0">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Published</span>
              <span className="text-lg font-extrabold text-slate-800">{stats.published}</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="h-10 w-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Scheduled</span>
              <span className="text-lg font-extrabold text-slate-800">{stats.scheduled}</span>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-500 shrink-0">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Drafts</span>
              <span className="text-lg font-extrabold text-slate-800">{stats.drafts}</span>
            </div>
          </div>

        </div>

        {/* Dashboard contents table */}
        {loading ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500 mx-auto"></div>
            <p className="text-xs text-slate-400 font-semibold">Fetching articles list...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-100 rounded-3xl p-6 text-center text-red-600 space-y-2">
            <AlertCircle className="h-8 w-8 mx-auto" />
            <p className="font-semibold text-sm">{error}</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center space-y-3">
            <FileText className="h-10 w-10 text-slate-200 mx-auto" />
            <h3 className="font-bold text-slate-700 text-sm">No Articles Yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">Click "+ New Article" to write your first financial rule guide or regulatory post.</p>
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider select-none">
                    <th className="py-4 px-6">Title</th>
                    <th className="py-4 px-6">Category</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6">Published Date</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs font-medium">
                  {posts.map((post) => {
                    const isPub = post.status === 'published' && new Date(post.publishedAt) <= new Date();
                    const isSched = post.status === 'scheduled' || (post.status === 'published' && new Date(post.publishedAt) > new Date());
                    
                    return (
                      <tr key={post._id} className="hover:bg-slate-50/50 transition">
                        <td className="py-4 px-6 max-w-xs sm:max-w-md">
                          <span className="font-bold text-slate-800 block truncate">{post.title}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5 font-semibold font-mono truncate">/{post.slug}</span>
                        </td>
                        <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                          {post.category.replace(/-/g, ' ')}
                        </td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                            isPub ? 'bg-green-50 text-green-600 border border-green-100' :
                            isSched ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                            'bg-slate-100 text-slate-500'
                          }`}>
                            {isPub ? 'Published' : isSched ? 'Scheduled' : 'Draft'}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-400 whitespace-nowrap">
                          {new Date(post.publishedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="py-4 px-6 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            onClick={() => handleStatusToggle(post._id, post.status)}
                            className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition ${
                              post.status === 'published'
                                ? 'bg-amber-50 border-amber-100 text-amber-600 hover:bg-amber-100'
                                : 'bg-green-50 border-green-100 text-green-600 hover:bg-green-100'
                            }`}
                          >
                            {post.status === 'published' ? 'Unpublish' : 'Publish'}
                          </button>
                          <Link
                            to={`/admin/blog/edit/${post._id}`}
                            className="inline-flex items-center justify-center h-7 w-7 bg-slate-50 text-slate-600 hover:bg-brand-50 hover:text-brand-600 rounded-lg border border-slate-100 transition"
                            title="Edit"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            to={`/blog/${post.slug}`}
                            target="_blank"
                            className="inline-flex items-center justify-center h-7 w-7 bg-slate-50 text-slate-600 hover:bg-brand-50 hover:text-brand-600 rounded-lg border border-slate-100 transition"
                            title="View Public Post"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDelete(post._id)}
                            className="inline-flex items-center justify-center h-7 w-7 bg-slate-50 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg border border-slate-100 transition"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
