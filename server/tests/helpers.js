// In-memory MongoDB lifecycle and a signed-in user factory for route tests.
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const User = require('../src/models/User');
const generateToken = require('../src/utils/generateToken');

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create({
    instance: { launchTimeout: 120000 },
  });
  await mongoose.connect(mongo.getUri());
}, 120000);

afterEach(async () => {
  const collections = mongoose.connection.collections;
  await Promise.all(Object.values(collections).map((collection) => collection.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongo) {
    await mongo.stop();
  }
});

const createUserAndToken = async (overrides = {}) => {
  const user = await User.create({
    name: overrides.name || 'Ada Lovelace',
    email: overrides.email || `user-${Date.now()}-${Math.random().toString(16).slice(2)}@example.com`,
    password: overrides.password || 'secret1',
  });
  const token = generateToken(user.id);
  return { user, token };
};

module.exports = { createUserAndToken };
