const jwt  = require('jsonwebtoken');
const User = require('../models/User');

/**
 * protect — JWT Authentication Middleware
 *
 * Checks for "Authorization: Bearer <token>" header.
 * Verifies the token, then attaches the user to req.user.
 * All protected routes use this middleware.
 */
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];

      // Verify token with secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request (excluding password)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ success: false, message: 'User not found' });
      }

      return next();
    } catch (err) {
      return res.status(401).json({ success: false, message: 'Token invalid or expired' });
    }
  }

  return res.status(401).json({ success: false, message: 'No token provided' });
};

module.exports = { protect };
