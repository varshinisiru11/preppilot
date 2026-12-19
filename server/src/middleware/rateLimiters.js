// Rate limits for public auth routes. Disabled under Jest.
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'test',
  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      message: 'Too many attempts. Try again in 15 minutes.',
    });
  },
});

module.exports = { authLimiter };
