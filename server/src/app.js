// Express application: security middleware, health check, and error pipeline. Does not listen.
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const compression = require('compression');
const mongoSanitize = require('express-mongo-sanitize');
const config = require('./config/env');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const questionRoutes = require('./routes/questionRoutes');
const attemptRoutes = require('./routes/attemptRoutes');
const mockRoutes = require('./routes/mockRoutes');
const statsRoutes = require('./routes/statsRoutes');
const companyRoutes = require('./routes/companyRoutes');
const progressRoutes = require('./routes/progressRoutes');

const app = express();

// Behind a hosting proxy (Render, Railway...) the real client IP is in X-Forwarded-For;
// without this the rate limiter sees every request as coming from the proxy.
app.set('trust proxy', 1);

// CLIENT_URL may hold several comma-separated origins (e.g. production and a preview URL).
const allowedOrigins = config.clientUrl
  .split(',')
  .map((url) => url.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      // No Origin header means a non-browser client (curl, health checks): allow it.
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10kb' }));
app.use(mongoSanitize());
app.use(compression());

if (config.nodeEnv !== 'test') {
  app.use(morgan('dev'));
}

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/attempts', attemptRoutes);
app.use('/api/mock', mockRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/progress', progressRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
