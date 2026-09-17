import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import Admin from '../models/Admin.js';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-super-secret-toolbox-key';

export const loginAdmin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ status: 'error', message: 'Username and password are required.' });
  }

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(401).json({ status: 'error', message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ status: 'error', message: 'Invalid credentials.' });
    }

    // Generate secure random CSRF token
    const csrfToken = crypto.randomBytes(32).toString('hex');

    // Create session JWT token
    const token = jwt.sign(
      { id: admin._id, username: admin.username, csrfToken },
      JWT_SECRET,
      { expiresIn: '12h' }
    );

    // Write HttpOnly Cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 12 * 60 * 60 * 1000 // 12 hours
    });

    res.json({
      status: 'success',
      message: 'Logged in successfully.',
      csrfToken,
      username: admin.username
    });
  } catch (err) {
    console.error('[Admin Login Error]', err);
    res.status(500).json({ status: 'error', message: 'Internal server error.' });
  }
};

export const logoutAdmin = (req, res) => {
  res.clearCookie('token');
  res.json({ status: 'success', message: 'Logged out successfully.' });
};

export const checkAuth = (req, res) => {
  res.json({
    status: 'success',
    username: req.user.username,
    csrfToken: req.user.csrfToken
  });
};
