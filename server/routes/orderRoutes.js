const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// User routes (all protected)
router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);

// Admin routes (all protected & admin only)
router.get('/admin/all', protect, admin, getAllOrders);
router.put('/admin/:id/status', protect, admin, updateOrderStatus);

// Detail route (protected) - placed last to avoid catching sub-routes
router.get('/:id', protect, getOrderById);

module.exports = router;
