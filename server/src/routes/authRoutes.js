// Auth routes: register, login, and the current user's profile.
const express = require('express');
const { body } = require('express-validator');
const { register, login, getMe, updateMe, updatePassword } = require('../controllers/authController');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const { authLimiter } = require('../middleware/rateLimiters');

const router = express.Router();

const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email').trim().normalizeEmail().isEmail().withMessage('Email is invalid'),
  body('password').isString().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginRules = [
  body('email').trim().normalizeEmail().isEmail().withMessage('Email is invalid'),
  body('password').isString().notEmpty().withMessage('Password is required'),
  body('remember').optional().isBoolean().toBoolean(),
];

const nameRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
];

const passwordRules = [
  body('currentPassword').isString().notEmpty().withMessage('Current password is required'),
  body('newPassword').isString().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

router.post('/register', authLimiter, registerRules, validate, register);
router.post('/login', authLimiter, loginRules, validate, login);
router.get('/me', protect, getMe);
router.patch('/me', protect, nameRules, validate, updateMe);
router.patch('/password', protect, passwordRules, validate, updatePassword);

module.exports = router;
