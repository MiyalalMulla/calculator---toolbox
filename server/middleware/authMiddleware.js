import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-super-secret-toolbox-key';

export const protectAdmin = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ status: 'error', message: 'Unauthorized: Access token missing.' });
    }

    // Decode and verify JWT
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    // CSRF validation for all mutation methods
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      const csrfHeaderToken = req.headers['x-csrf-token'];
      
      if (!csrfHeaderToken || csrfHeaderToken !== decoded.csrfToken) {
        return res.status(403).json({ status: 'error', message: 'Forbidden: CSRF validation failed.' });
      }
    }

    next();
  } catch (error) {
    return res.status(401).json({ status: 'error', message: 'Unauthorized: Invalid or expired session.' });
  }
};
