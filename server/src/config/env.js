// Loads environment variables and exports a frozen, validated config object.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dotenv = require('dotenv');

const envPath = path.join(__dirname, '../../.env');
const examplePath = path.join(__dirname, '../../.env.example');

// First run convenience: create server/.env from .env.example (with a random JWT secret)
// so `npm run dev` works without a manual setup step. Never runs in production or tests.
if (
  !['test', 'production'].includes(process.env.NODE_ENV) &&
  !fs.existsSync(envPath) &&
  fs.existsSync(examplePath)
) {
  const text = fs
    .readFileSync(examplePath, 'utf8')
    .replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${crypto.randomBytes(32).toString('hex')}`);
  fs.writeFileSync(envPath, text);
  console.log('Created server/.env from .env.example');
}

dotenv.config({ path: envPath });

const REQUIRED = ['MONGO_URI', 'JWT_SECRET', 'CLIENT_URL'];

if (process.env.NODE_ENV !== 'test') {
  const missing = REQUIRED.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.error(
      `Missing required environment variables: ${missing.join(', ')}. Copy .env.example to .env and fill them in.`
    );
    process.exit(1);
  }
}

const config = Object.freeze({
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL,
  nodeEnv: process.env.NODE_ENV || 'development',
});

module.exports = config;
