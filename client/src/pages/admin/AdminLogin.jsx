import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, AlertCircle, CheckCircle } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Check if already logged in
    fetch('/api/admin/auth/check')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          sessionStorage.setItem('csrfToken', data.csrfToken);
          navigate('/admin/blog');
        }
      })
      .catch(() => {});
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (data.status === 'success') {
        setSuccess(true);
        // Store CSRF Token in Session Storage
        sessionStorage.setItem('csrfToken', data.csrfToken);
        sessionStorage.setItem('username', data.username);
        
        setTimeout(() => {
          navigate('/admin/blog');
        }, 1000);
      } else {
        setError(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      setError('Could not establish connection to the login service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50/50 px-4 font-sans select-none">
      <div className="bg-white border border-slate-100 rounded-3xl shadow-premium p-8 w-full max-w-md space-y-6">
        
        <div className="text-center space-y-2">
          <div className="h-12 w-12 bg-brand-500 rounded-2xl flex items-center justify-center text-white mx-auto shadow-premium">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Admin Login</h2>
          <p className="text-xs text-slate-400">Authenticate to access the Blog CMS Dashboard.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-red-600">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-100 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-green-600">
            <CheckCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>Authentication successful! Redirecting...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Username</label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                disabled={loading || success}
                className="w-full !pl-10 pr-4 py-2.5 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition"
              />
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading || success}
                className="w-full !pl-10 pr-4 py-2.5 text-xs bg-slate-50/50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition"
              />
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs rounded-xl shadow-premium transition disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>

        </form>

      </div>
    </div>
  );
}
