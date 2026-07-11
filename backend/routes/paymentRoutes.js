const express = require('express');
const requireAuth = require('../middleware/authMiddleware');
const paymentController = require('../controllers/paymentController');

const router = express.Router();

router.get('/plans', paymentController.listPlans);
router.post('/payment/create-order', requireAuth, paymentController.createOrder);
router.post('/payment/verify', requireAuth, paymentController.verifyPayment);

module.exports = router;
