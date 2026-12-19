// A question in the shared interview bank. Seeded from src/data/questions.js.
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true, index: true },
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true },
    keywords: { type: [String], default: [] },
    tips: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
