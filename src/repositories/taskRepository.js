const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, '..', '..', 'data', 'tasks.json');

function readTasks() {
  const fileContents = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(fileContents);
}

function writeTasks(tasks) {
  fs.writeFileSync(dataFile, `${JSON.stringify(tasks, null, 2)}\n`, 'utf8');
}

function findAll() {
  return readTasks();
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

module.exports = { findAll, findById, create, update, remove };
