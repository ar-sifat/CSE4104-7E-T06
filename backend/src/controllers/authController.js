// Authentication: register, login, logout
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const tokenBlacklist = require('../utils/tokenBlacklist');

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });

// POST /register
const register = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    throw new AppError('Name, email and password are required', 400);
  }

  // role is always "student" here; admins are created separately
  await User.create({ name, email, password });

  res.status(201).json({
    success: true,
    message: 'Registration successful. Please log in',
  });
};

// POST /login
const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    throw new AppError('Email and password are required', 400);
  }

  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');

  if (!user || !(await user.matchPassword(String(password)))) {
    throw new AppError('Invalid email or password', 401);
  }
  if (!user.isActive) {
    throw new AppError('Your account has been deactivated', 403);
  }

  res.json({
    success: true,
    message: 'Login successful',
    token: createToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

// POST /logout
const logout = async (req, res) => {
  tokenBlacklist.add(req.token);
  res.json({ success: true, message: 'Logged out successfully' });
};

module.exports = { register, login, logout };
