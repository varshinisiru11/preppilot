// Practice attempt routes.
const express = require('express');
const { body, param } = require('express-validator');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createAttempt, rateAttempt } = require('../controllers/attemptController');

const router = express.Router();
router.use(protect);

router.post(
  '/',
  body('questionId').isMongoId().withMessage('Invalid question id'),
  body('answerText').optional().isString().isLength({ max: 4000 }).withMessage('Answer is too long'),
  body('timeSec').optional().isInt({ min: 0, max: 36000 }),
  validate,
  createAttempt
);
router.patch(
  '/:id/rating',
  param('id').isMongoId().withMessage('Invalid attempt id'),
  body('selfRating').isIn(['nailed', 'partial', 'missed']).withMessage('Invalid rating'),
  validate,
  rateAttempt
);

module.exports = router;
