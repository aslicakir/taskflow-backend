const { randomUUID } = require('node:crypto');
const taskRepository = require('../repositories/taskRepository');

function sendTaskList(req, res, extraFilters = {}) {
  const query = { ...req.query };
  if (query.sort && !query.sortBy) query.sortBy = query.sort;
  delete query.sort;
  const result = taskRepository.list({ ...query, ...extraFilters });
  return res.status(200).json({
    data: result.items,
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages
    }
  });
}

function listTasks(req, res) {
  return sendTaskList(req, res);
}

function searchTasks(req, res) {
  if (!req.query.keyword || req.query.keyword.trim() === '') {
    return res.status(400).json({ message: 'Arama için keyword sorgu parametresi zorunludur.' });
  }
  return sendTaskList(req, res);
}

function listTasksByAssignee(req, res) {
  const assignee = req.params.assignee.trim();
  if (!assignee) {
    return res.status(400).json({ message: 'Çalışan adı boş olamaz.' });
  }
  return sendTaskList(req, res, { assignee });
}

function getTask(req, res) {
  const task = taskRepository.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Görev bulunamadı.' });
  }

  return res.status(200).json({ data: task });
}

function createTask(req, res) {
  const body = req.body;
  const now = new Date().toISOString();
  const task = {
    id: randomUUID(),
    title: body.title.trim(),
    description: body.description === undefined ? '' : body.description.trim(),
    assignee: body.assignee === undefined ? '' : body.assignee.trim(),
    status: body.status || 'pending',
    priority: body.priority || 'medium',
    createdAt: now,
    updatedAt: now
  };

  return res.status(201).json({ data: taskRepository.create(task) });
}

function updateTask(req, res) {
  const updates = {};
  for (const field of ['title', 'description', 'assignee', 'status', 'priority']) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      updates[field] = typeof req.body[field] === 'string' &&
        ['title', 'description', 'assignee'].includes(field)
        ? req.body[field].trim()
        : req.body[field];
    }
  }

  updates.updatedAt = new Date().toISOString();
  const task = taskRepository.update(req.params.id, updates);
  if (!task) {
    return res.status(404).json({ message: 'Görev bulunamadı.' });
  }

  return res.status(200).json({ data: task });
}

function deleteTask(req, res) {
  const deleted = taskRepository.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'Görev bulunamadı.' });
  }

  return res.status(200).json({ message: 'Görev silindi.' });
}

module.exports = {
  listTasks,
  searchTasks,
  listTasksByAssignee,
  getTask,
  createTask,
  updateTask,
  deleteTask
};
