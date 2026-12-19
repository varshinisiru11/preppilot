// Upserts the built-in question bank and company profiles so a fresh database is usable at once.
const Question = require('../models/Question');
const Company = require('../models/Company');
const questions = require('../data/index');
const companies = require('../data/companies');

const upsertAll = (Model, items) =>
  Model.bulkWrite(
    items.map((item) => ({
      updateOne: { filter: { slug: item.slug }, update: { $set: item }, upsert: true },
    }))
  );

const seedQuestions = async () => {
  await upsertAll(Question, questions);
  await upsertAll(Company, companies);
  return questions.length;
};

seedQuestions.companyCount = companies.length;
module.exports = seedQuestions;
