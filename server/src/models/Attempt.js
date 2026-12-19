// One answer a user wrote to a question, in practice mode or inside a mock interview.
const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    category: { type: String, required: true },
    mode: { type: String, enum: ['practice', 'mock'], default: 'practice' },
    session: { type: mongoose.Schema.Types.ObjectId, ref: 'MockSession', default: null },
    answerText: { type: String, default: '', maxlength: 4000 },
    score: { type: Number, min: 0, max: 100, default: 0 },
    matched: { type: [String], default: [] },
    missed: { type: [String], default: [] },
    selfRating: { type: String, enum: ['nailed', 'partial', 'missed', null], default: null },
    timeSec: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true }
);

attemptSchema.index({ user: 1, createdAt: -1 });
attemptSchema.index({ user: 1, question: 1, createdAt: -1 });
attemptSchema.index({ session: 1, question: 1 });

module.exports = mongoose.model('Attempt', attemptSchema);
