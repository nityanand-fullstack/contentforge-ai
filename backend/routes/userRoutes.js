const express = require('express');
const requireAuth = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/me', requireAuth, userController.me);

module.exports = router;
