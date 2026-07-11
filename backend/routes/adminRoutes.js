const express = require('express');
const requireAdmin = require('../middleware/requireAdmin');
const adminAuthController = require('../controllers/adminAuthController');
const adminUserController = require('../controllers/adminUserController');
const adminStatsController = require('../controllers/adminStatsController');
const adminPlanController = require('../controllers/adminPlanController');
const adminTransactionController = require('../controllers/adminTransactionController');
const adminGenerationController = require('../controllers/adminGenerationController');

const router = express.Router();

router.post('/auth/login', adminAuthController.login);
router.get('/auth/me', requireAdmin, adminAuthController.me);

// Dashboard analytics
router.get('/stats', requireAdmin, adminStatsController.summary);

// User management
router.get('/users', requireAdmin, adminUserController.list);
router.get('/users/:id', requireAdmin, adminUserController.getById);
router.patch('/users/:id/block', requireAdmin, adminUserController.setBlocked);
router.patch('/users/:id/credits', requireAdmin, adminUserController.setCredits);

// Plan management
router.get('/plans', requireAdmin, adminPlanController.list);
router.post('/plans', requireAdmin, adminPlanController.create);
router.patch('/plans/:code', requireAdmin, adminPlanController.update);
router.patch('/plans/:code/active', requireAdmin, adminPlanController.setActive);

// Transactions
router.get('/transactions/stats', requireAdmin, adminTransactionController.stats);
router.get('/transactions', requireAdmin, adminTransactionController.list);
router.delete(
  '/transactions/pending',
  requireAdmin,
  adminTransactionController.deleteAllPending
);
router.delete(
  '/transactions/:id',
  requireAdmin,
  adminTransactionController.deletePending
);

// Generations
router.get('/generations', requireAdmin, adminGenerationController.list);
router.get('/generations/:id', requireAdmin, adminGenerationController.getById);

module.exports = router;
