// Practice attempts: evaluate an answer against the question's key ideas and store it.
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { evaluateAnswer } = require('../utils/scoring');
const { xpForAttempt, describeLevel } = require('../utils/levels');

const createAttempt = asyncHandler(async (req, res) => {
  const { questionId, answerText = '', timeSec = 0 } = req.body;
  const question = await Question.findById(questionId);
  if (!question) throw ApiError.notFound('Question not found');

  const before = (await Attempt.find({ user: req.user._id }).select('score mode').lean()).reduce((n, a) => n + xpForAttempt(a), 0);
  const result = evaluateAnswer(answerText, question.keywords);
  const attempt = await Attempt.create({
    user: req.user._id,
    question: question._id,
    category: question.category,
    mode: 'practice',
    answerText,
    score: result.score,
    matched: result.matched,
    missed: result.missed,
    timeSec,
  });

  const xpEarned = xpForAttempt({ score: result.score, mode: 'practice' });
  const after = describeLevel(before + xpEarned);
  res.status(201).json({
    success: true,
    progress: { xpEarned, ...after, leveledUp: after.level > describeLevel(before).level },
    attempt: { id: attempt.id, score: attempt.score, selfRating: attempt.selfRating },
    feedback: {
      score: result.score,
      matched: result.matched,
      missed: result.missed,
      wordCount: result.wordCount,
      notes: result.notes,
    },
    answer: question.answer,
    tips: question.tips,
  });
});

const rateAttempt = asyncHandler(async (req, res) => {
  const attempt = await Attempt.findOne({ _id: req.params.id, user: req.user._id });
  if (!attempt) throw ApiError.notFound('Attempt not found');
  attempt.selfRating = req.body.selfRating;
  await attempt.save();
  res.status(200).json({ success: true, selfRating: attempt.selfRating });
});

module.exports = { createAttempt, rateAttempt };
