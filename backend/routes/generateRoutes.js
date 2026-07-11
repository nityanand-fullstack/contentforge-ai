const express = require('express');
const requireAuth = require('../middleware/authMiddleware');
const requireCredits = require('../middleware/requireCredits');
const generateController = require('../controllers/generateController');

const router = express.Router();

router.post('/content', requireAuth, requireCredits(1), generateController.content);
router.post('/image', requireAuth, requireCredits(2), generateController.image);
router.get('/history', requireAuth, generateController.history);

module.exports = router;
