// Progress stats for the signed-in user.
const express = require('express');
const { query } = require('express-validator');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');
const { getStats } = require('../controllers/statsController');

const router = express.Router();
router.use(protect);
router.get('/', query('tzOffset').optional().isInt({ min: -840, max: 840 }), validate, getStats);

module.exports = router;
