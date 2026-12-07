// Profile of the logged-in user
const AppError = require('../utils/AppError');

// GET /profile
const getProfile = async (req, res) => {
  res.json({ success: true, data: req.user });
};

// PUT /profile  (name and/or password)
const updateProfile = async (req, res) => {
  const { name, password } = req.body || {};

  if (!name && !password) {
    throw new AppError('Please provide a name or a new password', 400);
  }

  const user = req.user;
  if (name) user.name = name;
  if (password) user.password = password; // encrypted automatically before saving

  await user.save();

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
};

module.exports = { getProfile, updateProfile };
