// Process entrypoint: connect to MongoDB, listen, and shut down cleanly.
const mongoose = require('mongoose');
const config = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');
const seedQuestions = require('./services/seedQuestions');

let server;

const shutdown = (exitCode) => {
  const closeDbAndExit = () => {
    mongoose.connection
      .close()
      .catch(() => {})
      .finally(() => {
        process.exit(exitCode);
      });
  };

  if (server) {
    server.close(closeDbAndExit);
    return;
  }
  closeDbAndExit();
};

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
  shutdown(1);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  shutdown(1);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down');
  shutdown(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down');
  shutdown(0);
});

const start = async () => {
  await connectDB(config.mongoUri);
  const seeded = await seedQuestions();
  console.log(`Question bank ready (${seeded} questions, ${seedQuestions.companyCount} companies)`);
  server = app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
