const express = require('express');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.get('/completed', reportController.completedTasks);
router.get('/pending', reportController.pendingTasks);
router.get('/summary', reportController.taskSummary);

module.exports = router;
