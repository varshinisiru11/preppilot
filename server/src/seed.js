// `npm run seed`: loads or refreshes the question bank (the server also does this on start).
const mongoose = require('mongoose');
const config = require('./config/env');
const connectDB = require('./config/db');
const seedQuestions = require('./services/seedQuestions');

(async () => {
  await connectDB(config.mongoUri);
  const count = await seedQuestions();
  console.log(`Seeded ${count} questions and ${seedQuestions.companyCount} companies.`);
  await mongoose.connection.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
