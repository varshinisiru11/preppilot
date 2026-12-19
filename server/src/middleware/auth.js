// Requires a valid Bearer token and attaches the current user to the request.
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Reads `Authorization: Bearer <token>`, verifies the JWT, and loads the user.
 * Calls next with 401 when the header is missing, the token is invalid or
 * expired, or the account no longer exists.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Not authorized');
  }

  const token = header.slice('Bearer '.length).trim();
  if (!token) {
    throw ApiError.unauthorized('Not authorized');
  }

  const decoded = jwt.verify(token, config.jwtSecret);
  const user = await User.findById(decoded.id);
  if (!user) {
    throw ApiError.unauthorized('Not authorized');
  }

  req.user = user;
  next();
});

module.exports = protect;
