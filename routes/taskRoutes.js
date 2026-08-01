const express = require('express');
const router = express.Router();
const taskService = require('../services/taskService');

router.get('/tasks', (req, res) => {
  const tasks = taskService.getAllTasks();
  res.json(tasks);
});

router.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = taskService.getTaskById(id);

  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  res.json(task);
});

module.exports = router;