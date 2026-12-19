// Mock interviews: start a timed set, save answers silently, then score and review at the end.
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const MockSession = require('../models/MockSession');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { evaluateAnswer, average } = require('../utils/scoring');
const { companyCategories } = require('../utils/companyFilter');

const publicQuestion = (question) => ({
  _id: question._id,
  category: question.category,
  difficulty: question.difficulty,
  question: question.question,
});

const loadOwnedSession = async (id, userId) => {
  const session = await MockSession.findOne({ _id: id, user: userId });
  if (!session) throw ApiError.notFound('Mock interview not found');
  return session;
};

/** Builds the full review payload for a finished session. */
const buildReview = async (session) => {
  const [questions, attempts] = await Promise.all([
    Question.find({ _id: { $in: session.questions } }).lean(),
    Attempt.find({ session: session._id }).lean(),
  ]);
  const byId = new Map(questions.map((item) => [String(item._id), item]));
  const attemptById = new Map(attempts.map((item) => [String(item.question), item]));

  const items = session.questions.map((id) => {
    const question = byId.get(String(id));
    const attempt = attemptById.get(String(id));
    return {
      questionId: id,
      category: question.category,
      difficulty: question.difficulty,
      question: question.question,
      modelAnswer: question.answer,
      tips: question.tips,
      answered: Boolean(attempt && attempt.answerText.trim()),
      answerText: attempt ? attempt.answerText : '',
      score: attempt ? attempt.score : 0,
      matched: attempt ? attempt.matched : [],
      missed: attempt ? attempt.missed : question.keywords.map((key) => key.split('|')[0].trim()),
      timeSec: attempt ? attempt.timeSec : 0,
    };
  });

  return {
    id: session.id,
    category: session.category,
    difficulty: session.difficulty,
    status: session.status,
    score: session.score,
    completedAt: session.completedAt,
    createdAt: session.createdAt,
    items,
  };
};

const startMock = asyncHandler(async (req, res) => {
  const { category = 'All', difficulty = 'all', count = 5, secondsPerQuestion = 120, company } = req.body;

  const match = {};
  const companyTopics = await companyCategories(company);
  if (category !== 'All') match.category = companyTopics && !companyTopics.includes(category) ? { $in: [] } : category;
  else if (companyTopics) match.category = { $in: companyTopics };
  if (difficulty !== 'all') match.difficulty = difficulty;

  const picked = await Question.aggregate([{ $match: match }, { $sample: { size: Number(count) } }]);
  if (picked.length === 0) throw ApiError.notFound('No questions match these filters');

  const session = await MockSession.create({
    user: req.user._id,
    category,
    difficulty,
    secondsPerQuestion: Number(secondsPerQuestion),
    questions: picked.map((item) => item._id),
  });

  res.status(201).json({
    success: true,
    session: {
      id: session.id,
      category,
      difficulty,
      secondsPerQuestion: session.secondsPerQuestion,
      status: session.status,
    },
    questions: picked.map(publicQuestion),
    answered: [],
  });
});

const saveMockAnswer = asyncHandler(async (req, res) => {
  const session = await loadOwnedSession(req.params.id, req.user._id);
  if (session.status !== 'in_progress') throw ApiError.badRequest('This interview is already finished');

  const { questionId, answerText = '', timeSec = 0 } = req.body;
  if (!session.questions.some((id) => String(id) === questionId)) {
    throw ApiError.badRequest('That question is not part of this interview');
  }

  const question = await Question.findById(questionId);
  const result = evaluateAnswer(answerText, question.keywords);

  await Attempt.findOneAndUpdate(
    { user: req.user._id, session: session._id, question: question._id },
    {
      user: req.user._id,
      session: session._id,
      question: question._id,
      category: question.category,
      mode: 'mock',
      answerText,
      score: result.score,
      matched: result.matched,
      missed: result.missed,
      timeSec,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(200).json({ success: true });
});

const finishMock = asyncHandler(async (req, res) => {
  const session = await loadOwnedSession(req.params.id, req.user._id);

  if (session.status === 'in_progress') {
    const attempts = await Attempt.find({ session: session._id }).select('question score').lean();
    const scoreByQuestion = new Map(attempts.map((item) => [String(item.question), item.score]));
    session.score = average(session.questions.map((id) => scoreByQuestion.get(String(id)) || 0));
    session.status = 'completed';
    session.completedAt = new Date();
    await session.save();
  }

  res.status(200).json({ success: true, review: await buildReview(session) });
});

const getMock = asyncHandler(async (req, res) => {
  const session = await loadOwnedSession(req.params.id, req.user._id);

  if (session.status === 'completed') {
    return res.status(200).json({ success: true, review: await buildReview(session) });
  }

  const [questions, attempts] = await Promise.all([
    Question.find({ _id: { $in: session.questions } }).lean(),
    Attempt.find({ session: session._id }).select('question answerText').lean(),
  ]);
  const byId = new Map(questions.map((item) => [String(item._id), item]));
  return res.status(200).json({
    success: true,
    session: {
      id: session.id,
      category: session.category,
      difficulty: session.difficulty,
      secondsPerQuestion: session.secondsPerQuestion,
      status: session.status,
    },
    questions: session.questions.map((id) => publicQuestion(byId.get(String(id)))),
    answered: attempts.filter((item) => item.answerText.trim()).map((item) => String(item.question)),
  });
});

const listMocks = asyncHandler(async (req, res) => {
  const sessions = await MockSession.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();
  res.status(200).json({
    success: true,
    data: sessions.map((item) => ({
      id: item._id,
      category: item.category,
      difficulty: item.difficulty,
      status: item.status,
      score: item.score,
      questionCount: item.questions.length,
      createdAt: item.createdAt,
      completedAt: item.completedAt,
    })),
  });
});

module.exports = { startMock, saveMockAnswer, finishMock, getMock, listMocks };
