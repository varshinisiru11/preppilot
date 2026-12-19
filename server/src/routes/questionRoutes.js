// Question bank routes (all require sign-in).
const express = require('express');
const { param, query } = require('express-validator');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  getMeta,
  listQuestions,
  nextQuestion,
  toggleBookmark,
} = require('../controllers/questionController');

const router = express.Router();
router.use(protect);

const filterRules = [
  query('difficulty').optional().isIn(['all', 'easy', 'medium', 'hard']).withMessage('Invalid difficulty'),
  query('category').optional().isString().isLength({ max: 40 }),
  query('company').optional().matches(/^[a-z0-9-]+$/).isLength({ max: 60 }),
];

router.get('/meta', getMeta);
router.get(
  '/',
  filterRules,
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('search').optional().isString().isLength({ max: 100 }),
  query('saved').optional().isIn(['true', 'false']),
  validate,
  listQuestions
);
router.get('/next', filterRules, query('exclude').optional().isMongoId(), validate, nextQuestion);
router.post('/:id/bookmark', param('id').isMongoId().withMessage('Invalid question id'), validate, toggleBookmark);

module.exports = router;
