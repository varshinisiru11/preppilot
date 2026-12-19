// Company routes (all require sign-in).
const express = require('express');
const { param, query } = require('express-validator');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const { listCompanies, getCompany } = require('../controllers/companyController');

const router = express.Router();
router.use(protect);

router.get(
  '/',
  query('search').optional().isString().isLength({ max: 60 }),
  query('type').optional().isString().isLength({ max: 40 }),
  validate,
  listCompanies
);
router.get('/:slug', param('slug').isString().matches(/^[a-z0-9-]+$/).isLength({ max: 60 }), validate, getCompany);

module.exports = router;
