// Central error handler: maps known failures to a consistent JSON shape.
const config = require('../config/env');

const isMalformedJson = (err) =>
  err.type === 'entity.parse.failed' ||
  (err instanceof SyntaxError &&
    err.status === 400 &&
    Object.prototype.hasOwnProperty.call(err, 'body'));

const duplicateField = (err) => {
  if (err.keyValue && typeof err.keyValue === 'object') {
    const fields = Object.keys(err.keyValue);
    if (fields.length > 0) {
      return fields[0];
    }
  }
  if (err.keyPattern && typeof err.keyPattern === 'object') {
    const fields = Object.keys(err.keyPattern);
    if (fields.length > 0) {
      return fields[0];
    }
  }
  return 'field';
};

const validationErrors = (err) =>
  Object.values(err.errors || {}).map((item) => ({
    field: item.path || 'field',
    msg: item.message,
  }));

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, _next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let errors = err.errors;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    errors = validationErrors(err);
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path || 'id'}`;
    errors = undefined;
  } else if (err.code === 11000) {
    statusCode = 409;
    message = `Duplicate value for ${duplicateField(err)}`;
    errors = undefined;
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
    errors = undefined;
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
    errors = undefined;
  } else if (isMalformedJson(err)) {
    statusCode = 400;
    message = 'Malformed JSON';
    errors = undefined;
  } else if (!err.isOperational) {
    statusCode = 500;
    message = 'Internal server error';
    errors = undefined;
  }

  if (statusCode >= 500 && config.nodeEnv !== 'test') {
    console.error(err);
  }

  const body = { success: false, message };
  if (errors && errors.length > 0) {
    body.errors = errors;
  }
  if (config.nodeEnv === 'development' && err.stack) {
    body.stack = err.stack;
  }

  res.status(statusCode).json(body);
};

module.exports = errorHandler;
