// Admin: view users and activate / deactivate accounts
const User = require('../models/User');
const AppError = require('../utils/AppError');

// GET /admin/users
const getUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, count: users.length, data: users });
};

// PUT /admin/users/:id   body: { "isActive": true } or { "isActive": false }
const updateUserStatus = async (req, res) => {
  const { isActive } = req.body || {};

  if (typeof isActive !== 'boolean') {
    throw new AppError('isActive must be true or false', 400);
  }
  if (req.params.id === String(req.user._id)) {
    throw new AppError('You cannot change your own account status', 400);
  }

  const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true });
  if (!user) throw new AppError('User not found', 404);

  res.json({
    success: true,
    message: isActive ? 'User activated' : 'User deactivated',
    data: user,
  });
};

module.exports = { getUsers, updateUserStatus };
