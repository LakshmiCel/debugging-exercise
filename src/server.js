const express = require('express');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.use('/tasks', tasksRouter);

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.server = server;

module.exports = app;
