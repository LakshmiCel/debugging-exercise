const express = require('express');
const router = express.Router();
const Task = require('../models/task');
const { paginate, calculateStats } = require('../utils/helpers');
const { validateTaskInput } = require('../middleware/validation');

router.get('/', (req, res) => {
  const { page = 1, pageSize = 10, priority } = req.query;
  let tasks = Task.getAll();

  if (priority) {
    tasks = Task.getByPriority(priority);
  }

  const paginatedTasks = paginate([...tasks], Number(page), Number(pageSize));
  const stats = calculateStats(tasks);

  res.json({ tasks: paginatedTasks, stats, page: Number(page), pageSize: Number(pageSize) });
});

router.get('/:id', (req, res) => {
  const task = Task.getById(Number(req.params.id));
  if (task) {
    res.json(task);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

router.post('/', validateTaskInput, (req, res) => {
  const { title, priority } = req.body;
  const task = Task.create(title, priority);
  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const { title, priority, completed } = req.body;
  const task = Task.update(Number(req.params.id), { title, priority, completed });
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
});

router.delete('/:id', (req, res) => {
  const deleted = Task.delete(Number(req.params.id));
  if (deleted) {
    res.json({ message: 'Task deleted' });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

router.get('/overdue/:days', (req, res) => {
  const days = parseInt(req.params.days);
  const tasks = Task.getOverdue(days);
  res.json({ tasks, count: tasks.length });
});

module.exports = router;
