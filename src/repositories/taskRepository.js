const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, '..', '..', 'data', 'tasks.json');
const priorityRank = { low: 1, medium: 2, high: 3 };
const statusRank = { pending: 1, 'in-progress': 2, completed: 3 };

function readTasks() {
  const fileContents = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(fileContents);
}

function writeTasks(tasks) {
  fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2) + '\n', 'utf8');
}

function findAll() {
  return readTasks();
}

function list(filters = {}) {
  const page = Number(filters.page) || 1;
  const limit = Number(filters.limit) || 10;
  const sortBy = filters.sortBy || 'createdAt';
  const sortOrder = filters.sortOrder || 'desc';
  const keyword = filters.keyword ? filters.keyword.toLocaleLowerCase('tr-TR') : '';
  const assignee = filters.assignee ? filters.assignee.toLocaleLowerCase('tr-TR') : '';

  const filtered = readTasks().filter((task) => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (assignee && !task.assignee.toLocaleLowerCase('tr-TR').includes(assignee)) return false;

    if (keyword) {
      const searchableText = (task.title + ' ' + task.description).toLocaleLowerCase('tr-TR');
      if (!searchableText.includes(keyword)) return false;
    }
    return true;
  });

  filtered.sort((left, right) => {
    let comparison;
    if (sortBy === 'priority') {
      comparison = (priorityRank[left.priority] || 0) - (priorityRank[right.priority] || 0);
    } else if (sortBy === 'status') {
      comparison = (statusRank[left.status] || 0) - (statusRank[right.status] || 0);
    } else {
      const leftValue = String(left[sortBy] || '');
      const rightValue = String(right[sortBy] || '');
      comparison = leftValue.localeCompare(rightValue, 'tr-TR', { sensitivity: 'base' });
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const total = filtered.length;
  const start = (page - 1) * limit;
  return {
    items: filtered.slice(start, start + limit),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
}

function findById(id) {
  return readTasks().find((task) => task.id === id) || null;
}

function create(task) {
  const tasks = readTasks();
  tasks.push(task);
  writeTasks(tasks);
  return task;
}

function update(id, updates) {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) return null;

  tasks[index] = { ...tasks[index], ...updates, id };
  writeTasks(tasks);
  return tasks[index];
}

function remove(id) {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) return false;

  tasks.splice(index, 1);
  writeTasks(tasks);
  return true;
}

module.exports = { findAll, list, findById, create, update, remove };
