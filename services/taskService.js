const db = require('../repositories/taskRepository');

function formatTask(row) {
  return {
    id: row.id,
    title: row.title,
    done: Boolean(row.done)
  };
}

function getAllTasks() {
  const stmt = db.prepare('SELECT * FROM tasks');
  const rows = stmt.all();
  return rows.map(formatTask);
}

function getTaskById(id) {
  const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  const row = stmt.get(id);

  if (!row) return undefined;

  return formatTask(row);
}

function createTask(title) {
  const insert = db.prepare('INSERT INTO tasks (title, done) VALUES (?, ?)');
  const result = insert.run(title, 0);

  const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);

  return formatTask(newTask);
}

module.exports = { getAllTasks, getTaskById, createTask };
