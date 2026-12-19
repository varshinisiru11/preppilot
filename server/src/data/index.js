// Combines every question file into one bank. The first definition of a slug wins, so the
// original questions are never overwritten by later files.
const base = require('./questions');
const core = require('./questionsCore');
const cs = require('./questionsCS');
const coding = require('./questionsCoding');

const seen = new Set();
const questions = [...base, ...core, ...cs, ...coding].filter((item) => {
  if (seen.has(item.slug)) return false;
  seen.add(item.slug);
  return true;
});

module.exports = questions;
