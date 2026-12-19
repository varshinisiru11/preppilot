// Level, XP, learning path (worlds and stages) and badges for the signed-in user.
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const MockSession = require('../models/MockSession');
const asyncHandler = require('../utils/asyncHandler');
const { average } = require('../utils/scoring');
const { dayKey, computeStreak } = require('../utils/streak');
const { xpForAttempt, describeLevel, buildWorlds, buildBadges } = require('../utils/levels');

const getProgress = asyncHandler(async (req, res) => {
  const offset = Number(req.query.tzOffset) || 0;
  const [questions, attempts, mocks] = await Promise.all([
    Question.find().select('category').lean(),
    Attempt.find({ user: req.user._id }).sort({ createdAt: -1 }).select('question category score mode createdAt').lean(),
    MockSession.countDocuments({ user: req.user._id, status: 'completed' }),
  ]);
  const latest = new Map();
  attempts.forEach((a) => !latest.has(String(a.question)) && latest.set(String(a.question), a));
  const totals = new Map();
  questions.forEach((q) => totals.set(q.category, (totals.get(q.category) || 0) + 1));
  const byCategory = [...totals.entries()].map(([category, total]) => {
    const scores = [...latest.values()].filter((a) => a.category === category).map((a) => a.score);
    return { category, total, practiced: scores.length, mastery: scores.length ? average(scores) : 0 };
  });

  const xp = attempts.reduce((sum, a) => sum + xpForAttempt(a), 0);
  const lvl = describeLevel(xp);
  const worlds = buildWorlds(byCategory, lvl.level);
  const streak = computeStreak(new Set(attempts.map((a) => dayKey(a.createdAt, offset))), Date.now(), offset);
  const badges = buildBadges({
    attempts: attempts.length, streak, mocks, level: lvl.level, worlds,
    bestScore: attempts.reduce((m, a) => Math.max(m, a.score), 0),
  });
  res.status(200).json({ success: true, ...lvl, streak, worlds, badges });
});

module.exports = { getProgress };
