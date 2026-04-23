const express = require('express');
const router = express.Router();
const { getOrders, placeOrder, updateOrderStatus, deleteOrder } = require('../controllers/orderController');

router.get('/', getOrders);
router.post('/', placeOrder);
router.put('/:id', updateOrderStatus);
router.delete('/:id', deleteOrder);

module.exports = router;
