// Rejects a request when express-validator reports field errors.
const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

/**
 * Reads the express-validator result for this request.
 * If any check failed, forwards a 400 ApiError whose `errors` array is
 * `{ field, msg }` pairs. Otherwise continues to the route handler.
 *
 * Mount it immediately after the route's validation chain:
 * `router.post('/register', rules, validate, controller)`.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} _res
 * @param {import('express').NextFunction} next
 */
const validate = (req, _res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((item) => ({
    field: item.path || item.param || 'field',
    msg: item.msg,
  }));

  return next(ApiError.badRequest('Validation failed', errors));
};

module.exports = validate;
