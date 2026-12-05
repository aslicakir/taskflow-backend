const taskRepository = require('../repositories/taskRepository');

function getStatusReport(status) {
  const tasks = taskRepository.findAll().filter((task) => task.status === status);
  return { count: tasks.length };
}

function getSummary() {
  const tasks = taskRepository.findAll();
  const countsByStatus = { pending: 0, 'in-progress': 0, completed: 0 };
  const countsByPriority = { low: 0, medium: 0, high: 0 };

  for (const task of tasks) {
    if (Object.prototype.hasOwnProperty.call(countsByStatus, task.status)) {
      countsByStatus[task.status] += 1;
    }
    if (Object.prototype.hasOwnProperty.call(countsByPriority, task.priority)) {
      countsByPriority[task.priority] += 1;
    }
  }

  const completedRate = tasks.length === 0
    ? 0
    : Math.round((countsByStatus.completed / tasks.length) * 1000) / 10;

  return {
    totalTasks: tasks.length,
    countsByStatus,
    countsByPriority,
    completedRate
  };
}

module.exports = { getStatusReport, getSummary };
