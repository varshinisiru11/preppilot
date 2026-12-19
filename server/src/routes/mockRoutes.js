// Mock interview routes.
const express = require('express');
const { body, param } = require('express-validator');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const { startMock, saveMockAnswer, finishMock, getMock, listMocks } = require('../controllers/mockController');

const router = express.Router();
router.use(protect);

const idRule = param('id').isMongoId().withMessage('Invalid interview id');

router.get('/', listMocks);
router.post(
  '/',
  body('category').optional().isString().isLength({ max: 40 }),
  body('company').optional().matches(/^[a-z0-9-]+$/).isLength({ max: 60 }),
  body('difficulty').optional().isIn(['all', 'easy', 'medium', 'hard']),
  body('count').optional().isInt({ min: 3, max: 15 }).withMessage('Choose 3 to 15 questions'),
  body('secondsPerQuestion').optional().isInt({ min: 30, max: 600 }),
  validate,
  startMock
);
router.get('/:id', idRule, validate, getMock);
router.post(
  '/:id/answer',
  idRule,
  body('questionId').isMongoId().withMessage('Invalid question id'),
  body('answerText').optional().isString().isLength({ max: 4000 }),
  body('timeSec').optional().isInt({ min: 0, max: 36000 }),
  validate,
  saveMockAnswer
);
router.post('/:id/finish', idRule, validate, finishMock);

module.exports = router;
