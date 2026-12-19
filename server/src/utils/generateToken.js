// Signs a  JWT that carries the user id.
const jwt = require('jsonwebtoken');
const config = require('../config/env');

// Remembered sessions last 30 days; otherwise the configured default.
const generateToken = (id, remember = false) =>
  jwt.sign({ id }, config.jwtSecret, { expiresIn: remember ? '30d' : config.jwtExpiresIn });

module.exports = generateToken;
