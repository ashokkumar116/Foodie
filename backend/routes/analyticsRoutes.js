const express = require('express');
const {
  getOrdersOverTime,
  getTopSelling,
  getRevenue,
  getSummary,
} = require('../controllers/analyticsController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.get('/summary', auth, admin, getSummary);
router.get('/orders-over-time', auth, admin, getOrdersOverTime);
router.get('/top-selling', auth, admin, getTopSelling);
router.get('/revenue', auth, admin, getRevenue);

module.exports = router;
