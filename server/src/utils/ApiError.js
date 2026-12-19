// Operational HTTP error carrying a status code and optional field errors.
class ApiError extends Error {
  /**
   * @param {number} statusCode
   * @param {string} message
   * @param {{ field: string, msg: string }[]=} errors
   */
  constructor(statusCode, message, errors) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    if (errors) {
      this.errors = errors;
    }
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = 'Bad request', errors) {
    return new ApiError(400, message, errors);
  }

  static unauthorized(message = 'Unauthorized', errors) {
    return new ApiError(401, message, errors);
  }

  static forbidden(message = 'Forbidden', errors) {
    return new ApiError(403, message, errors);
  }

  static notFound(message = 'Not found', errors) {
    return new ApiError(404, message, errors);
  }

  static conflict(message = 'Conflict', errors) {
    return new ApiError(409, message, errors);
  }
}

module.exports = ApiError;
