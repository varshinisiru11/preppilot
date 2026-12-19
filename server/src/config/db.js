// Opens a Mongoose connection and reports the host, without exiting the process.
// In development, if no MongoDB is reachable, falls back to an embedded MongoDB whose data is
// kept in server/.mongo-data so accounts and progress survive restarts.
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

mongoose.set('strictQuery', true);

const startEmbedded = async () => {
  let MongoMemoryServer;
  try {
    ({ MongoMemoryServer } = require('mongodb-memory-server'));
  } catch {
    throw new Error('mongodb-memory-server is not installed. Run `npm install` in the server folder.');
  }
  const dbPath = path.join(__dirname, '../../.mongo-data');
  fs.mkdirSync(dbPath, { recursive: true });
  console.log('Starting embedded MongoDB (first run downloads the MongoDB binary, please wait)...');
  const mem = await MongoMemoryServer.create({
    instance: { dbPath, storageEngine: 'wiredTiger', port: 27018 },
  });
  process.once('exit', () => mem.stop().catch(() => {}));
  return mem.getUri('preppilot');
};

/**
 * Connect to MongoDB.
 * @param {string} uri
 * @returns {Promise<import('mongoose').Mongoose>}
 */
const connectDB = async (uri) => {
  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    if (process.env.NODE_ENV === 'production') throw err;
    // An explicit Atlas (mongodb+srv) URI means the person wants that database: fail loudly
    // instead of silently switching to a local one.
    if (uri.startsWith('mongodb+srv://')) {
      throw new Error(
        `Could not connect to MongoDB Atlas: ${err.message}\n` +
          'Check: (1) Atlas > Network Access allows your IP (add 0.0.0.0/0 for development), ' +
          '(2) the database user and password in MONGO_URI are correct, (3) your internet connection.'
      );
    }
    console.warn(`Could not reach MongoDB at ${uri} (${err.message}).`);
    console.warn('Falling back to an embedded development database. For your own MongoDB or Atlas, set MONGO_URI in server/.env.');
    const embeddedUri = await startEmbedded();
    const conn = await mongoose.connect(embeddedUri);
    console.log(`Embedded MongoDB connected: ${conn.connection.host}:${conn.connection.port}`);
    return conn;
  }
};

module.exports = connectDB;
