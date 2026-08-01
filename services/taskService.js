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

function updateTask(id, title, done) {
  const existing = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  if (!existing) return undefined;

  const newTitle = title !== undefined ? title : existing.title;
  const newDone = done !== undefined ? (done ? 1 : 0) : existing.done;

  db.prepare('UPDATE tasks SET title = ?, done = ? WHERE id = ?')
    .run(newTitle, newDone, id);

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  return formatTask(updated);
}

function deleteTask(id) {
  const existing = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  if (!existing) return false;

  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return true;
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
