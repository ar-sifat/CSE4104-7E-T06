// protect: allows only logged-in users (valid JWT token)
// adminOnly: allows only users with role "admin"
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const tokenBlacklist = require('../utils/tokenBlacklist');

const protect = async (req, res, next) => {
  const header = req.headers.authorization || '';

  if (!header.startsWith('Bearer ')) {
    throw new AppError('Not authorized. Please log in first', 401);
  }

  const token = header.split(' ')[1];

  if (tokenBlacklist.has(token)) {
    throw new AppError('Token is no longer valid. Please log in again', 401);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new AppError('Invalid or expired token. Please log in again', 401);
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new AppError('User no longer exists', 401);
  }
  if (!user.isActive) {
    throw new AppError('Your account has been deactivated', 403);
  }

  req.user = user;
  req.token = token;
  next();
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    throw new AppError('Access denied. Admin only', 403);
  }
  next();
};

module.exports = { protect, adminOnly };
