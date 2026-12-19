// A company profile: typical interview rounds, the topics it tests and preparation tips.
const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, index: true },
    tier: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    summary: { type: String, default: '' },
    categories: { type: [String], default: [] },
    rounds: { type: [String], default: [] },
    tips: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
