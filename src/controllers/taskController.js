const { randomUUID } = require('node:crypto');
const taskRepository = require('../repositories/taskRepository');

function listTasks(req, res) {
  res.status(200).json({ data: taskRepository.findAll() });
}

function getTask(req, res) {
  const task = taskRepository.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Görev bulunamadı.' });
  }

  return res.status(200).json({ data: task });
}

function createTask(req, res) {
  const { title, description = '', assignee = '', status = 'pending', priority = 'medium' } = req.body;

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ message: 'title alanı boş olmayan bir metin olmalıdır.' });
  }

  const now = new Date().toISOString();
  const task = {
    id: randomUUID(),
    title: title.trim(),
    description: typeof description === 'string' ? description : '',
    assignee: typeof assignee === 'string' ? assignee : '',
    status: typeof status === 'string' ? status : 'pending',
    priority: typeof priority === 'string' ? priority : 'medium',
    createdAt: now,
    updatedAt: now
  };

  return res.status(201).json({ data: taskRepository.create(task) });
}

function updateTask(req, res) {
  const allowedFields = ['title', 'description', 'assignee', 'status', 'priority'];
  const updates = {};

  for (const field of allowedFields) {
    if (Object.hasOwn(req.body, field)) updates[field] = req.body[field];
  }

  if (Object.hasOwn(updates, 'title') && (typeof updates.title !== 'string' || updates.title.trim() === '')) {
    return res.status(400).json({ message: 'title alanı boş olmayan bir metin olmalıdır.' });
  }
  if (typeof updates.title === 'string') updates.title = updates.title.trim();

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

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
