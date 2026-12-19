// A timed mock interview: a fixed set of questions answered in order, scored at the end.
const mongoose = require('mongoose');

const mockSessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    category: { type: String, default: 'All' },
    difficulty: { type: String, default: 'all' },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    secondsPerQuestion: { type: Number, default: 120 },
    status: { type: String, enum: ['in_progress', 'completed'], default: 'in_progress' },
    score: { type: Number, default: 0 },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

mockSessionSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('MockSession', mockSessionSchema);
