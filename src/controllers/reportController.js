const reportService = require('../services/reportService');

function completedTasks(req, res) {
  return res.status(200).json({ data: reportService.getStatusReport('completed') });
}

function pendingTasks(req, res) {
  return res.status(200).json({ data: reportService.getStatusReport('pending') });
}

function taskSummary(req, res) {
  return res.status(200).json({ data: reportService.getSummary() });
}

module.exports = { completedTasks, pendingTasks, taskSummary };
