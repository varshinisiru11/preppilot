// Progress summary for the dashboard: totals, streak, mastery per category, activity and weak spots.
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const MockSession = require('../models/MockSession');
const asyncHandler = require('../utils/asyncHandler');
const { average } = require('../utils/scoring');
const { DAY_MS, dayKey, computeStreak } = require('../utils/streak');

const getStats = asyncHandler(async (req, res) => {
  const offset = Number(req.query.tzOffset) || 0;
  const now = Date.now();

  const [questions, attempts, mocks] = await Promise.all([
    Question.find().select('category question').lean(),
    Attempt.find({ user: req.user._id }).sort({ createdAt: -1 }).select('question category score createdAt').lean(),
    MockSession.find({ user: req.user._id, status: 'completed' }).sort({ completedAt: -1 }).limit(5).lean(),
  ]);

  // Latest attempt per question (attempts are sorted newest first).
  const latest = new Map();
  attempts.forEach((item) => {
    const key = String(item.question);
    if (!latest.has(key)) latest.set(key, item);
  });

  const categoryTotals = new Map();
  questions.forEach((item) => {
    categoryTotals.set(item.category, (categoryTotals.get(item.category) || 0) + 1);
  });

  const byCategory = [...categoryTotals.entries()].map(([category, total]) => {
    const scores = [...latest.values()].filter((item) => item.category === category).map((item) => item.score);
    return {
      category,
      total,
      practiced: scores.length,
      mastery: scores.length ? average(scores) : 0,
    };
  });

  const days = new Set(attempts.map((item) => dayKey(item.createdAt, offset)));
  const activity = [];
  for (let i = 13; i >= 0; i -= 1) {
    const key = dayKey(now - i * DAY_MS, offset);
    activity.push({
      date: key,
      count: attempts.filter((item) => dayKey(item.createdAt, offset) === key).length,
    });
  }

  const questionById = new Map(questions.map((item) => [String(item._id), item]));
  const weakest = [...latest.values()]
    .filter((item) => item.score < 60)
    .sort((a, b) => a.score - b.score)
    .slice(0, 5)
    .map((item) => ({
      questionId: item.question,
      question: questionById.get(String(item.question))?.question || 'Question',
      category: item.category,
      score: item.score,
    }));

  const weakestCategory = byCategory
    .filter((item) => item.practiced > 0)
    .sort((a, b) => a.mastery - b.mastery)[0];

  res.status(200).json({
    success: true,
    totals: {
      attempts: attempts.length,
      practiced: latest.size,
      bankSize: questions.length,
      averageScore: average([...latest.values()].map((item) => item.score)),
      streak: computeStreak(days, now, offset),
      mocksCompleted: await MockSession.countDocuments({ user: req.user._id, status: 'completed' }),
    },
    byCategory,
    activity,
    weakest,
    weakestCategory: weakestCategory ? weakestCategory.category : null,
    recentMocks: mocks.map((item) => ({
      id: item._id,
      category: item.category,
      difficulty: item.difficulty,
      score: item.score,
      questionCount: item.questions.length,
      completedAt: item.completedAt,
    })),
  });
});

module.exports = { getStats };
