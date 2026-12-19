// Register, login, and profile updates. Passwords are never returned.
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

const INVALID_LOGIN = 'Invalid email or password';

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) {
    throw ApiError.conflict('An account with this email already exists');
  }

  const user = await User.create({ name, email, password });
  const token = generateToken(user.id, req.body.remember === true);
  res.status(201).json({ success: true, user, token });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw ApiError.unauthorized(INVALID_LOGIN);
  }

  const matches = await user.comparePassword(password);
  if (!matches) {
    throw ApiError.unauthorized(INVALID_LOGIN);
  }

  const token = generateToken(user.id, req.body.remember === true);
  res.status(200).json({ success: true, user, token });
});

const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

const updateMe = asyncHandler(async (req, res) => {
  req.user.name = req.body.name;
  await req.user.save();
  res.status(200).json({ success: true, user: req.user });
});

const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user.id).select('+password');
  if (!user) {
    throw ApiError.unauthorized('Not authorized');
  }

  const matches = await user.comparePassword(currentPassword);
  if (!matches) {
    throw ApiError.unauthorized('Current password is incorrect');
  }

  const reused = await user.comparePassword(newPassword);
  if (reused) {
    throw ApiError.badRequest('Validation failed', [
      { field: 'newPassword', msg: 'New password must be different from the current password' },
    ]);
  }

  user.password = newPassword;
  await user.save();
  res.status(200).json({ success: true, message: 'Password updated' });
});

module.exports = { register, login, getMe, updateMe, updatePassword };
