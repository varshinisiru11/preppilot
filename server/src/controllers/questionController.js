// Question bank: filters, practice picker, and bookmarks.
const mongoose = require('mongoose');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const Bookmark = require('../models/Bookmark');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { companyCategories } = require('../utils/companyFilter');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];

/** Latest score and attempt count per question for one user. */
const attemptSummary = async (userId, questionIds) => {
  const rows = await Attempt.aggregate([
    { $match: { user: userId, question: { $in: questionIds } } },
    { $sort: { createdAt: -1 } },
    { $group: { _id: '$question', lastScore: { $first: '$score' }, attempts: { $sum: 1 } } },
  ]);
  return new Map(rows.map((row) => [String(row._id), row]));
};

const baseFilter = async ({ category, difficulty, company }) => {
  const filter = {};
  const companyTopics = await companyCategories(company);
  if (category && category !== 'All') {
    // A topic inside a company view must be one of that company's topics.
    filter.category = companyTopics && !companyTopics.includes(category) ? { $in: [] } : category;
  } else if (companyTopics) {
    filter.category = { $in: companyTopics };
  }
  if (difficulty && difficulty !== 'all') filter.difficulty = difficulty;
  return filter;
};

const getMeta = asyncHandler(async (_req, res) => {
  const rows = await Question.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  res.status(200).json({
    success: true,
    categories: rows.map((row) => ({ name: row._id, count: row.count })),
    difficulties: ['easy', 'medium', 'hard'],
    total: rows.reduce((sum, row) => sum + row.count, 0),
  });
});

const listQuestions = asyncHandler(async (req, res) => {
  const { search, saved } = req.query;
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 12, 50);
  const filter = await baseFilter(req.query);
  if (search) filter.question = { $regex: escapeRegex(search), $options: 'i' };

  if (saved === 'true') {
    const marks = await Bookmark.find({ user: req.user._id }).select('question').lean();
    filter._id = { $in: marks.map((mark) => mark.question) };
  }

  const [items, total] = await Promise.all([
    Question.find(filter)
      .sort({ category: 1, difficulty: 1, createdAt: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-keywords')
      .lean(),
    Question.countDocuments(filter),
  ]);

  const ids = items.map((item) => item._id);
  const [marks, summary] = await Promise.all([
    Bookmark.find({ user: req.user._id, question: { $in: ids } }).select('question').lean(),
    attemptSummary(req.user._id, ids),
  ]);
  const savedSet = new Set(marks.map((mark) => String(mark.question)));

  const data = items.map((item) => {
    const stats = summary.get(String(item._id));
    return {
      ...item,
      bookmarked: savedSet.has(String(item._id)),
      attempts: stats ? stats.attempts : 0,
      lastScore: stats ? stats.lastScore : null,
    };
  });

  res.status(200).json({
    success: true,
    data,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
});

/** Picks the next practice question: unseen first, then weak ones, then anything but the last one. */
const nextQuestion = asyncHandler(async (req, res) => {
  const filter = await baseFilter(req.query);
  const { exclude } = req.query;

  const candidates = await Question.find(filter).select('_id').lean();
  if (candidates.length === 0) {
    throw ApiError.notFound('No questions match these filters');
  }

  const ids = candidates.map((item) => item._id);
  const summary = await attemptSummary(req.user._id, ids);
  const notExcluded = candidates.filter((item) => String(item._id) !== exclude);
  const pool = notExcluded.length > 0 ? notExcluded : candidates;

  const unseen = pool.filter((item) => !summary.has(String(item._id)));
  const weak = pool.filter((item) => {
    const stats = summary.get(String(item._id));
    return stats && stats.lastScore < 70;
  });
  const chosen = pickRandom(unseen.length > 0 ? unseen : weak.length > 0 ? weak : pool);

  const question = await Question.findById(chosen._id).select('category difficulty question').lean();
  const bookmarked = await Bookmark.exists({ user: req.user._id, question: chosen._id });
  const stats = summary.get(String(chosen._id));

  res.status(200).json({
    success: true,
    question: {
      ...question,
      bookmarked: Boolean(bookmarked),
      attempts: stats ? stats.attempts : 0,
      lastScore: stats ? stats.lastScore : null,
    },
    remaining: { total: candidates.length, unseen: unseen.length },
  });
});

const toggleBookmark = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const exists = await Question.exists({ _id: id });
  if (!exists) throw ApiError.notFound('Question not found');

  const existing = await Bookmark.findOneAndDelete({ user: req.user._id, question: id });
  if (existing) {
    return res.status(200).json({ success: true, bookmarked: false });
  }
  await Bookmark.create({ user: req.user._id, question: new mongoose.Types.ObjectId(id) });
  return res.status(200).json({ success: true, bookmarked: true });
});

module.exports = { getMeta, listQuestions, nextQuestion, toggleBookmark };
