const express = require('express');
const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.post('/', auth, placeOrder);
router.get('/my-orders', auth, getMyOrders);
router.get('/', auth, admin, getAllOrders);
router.patch('/:id/status', auth, admin, updateOrderStatus);

module.exports = router;
