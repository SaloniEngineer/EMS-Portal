const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../Controllers/dashboard controller');
const { authenticate } = require('../middleware/authMiddleware');

router.get('/stats', authenticate, getDashboardStats);

module.exports = router;