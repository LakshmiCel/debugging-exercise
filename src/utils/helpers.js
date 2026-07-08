function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return items.slice(start, end);
}

function formatTaskSummary(task) {
  const status = task.completed ? '[x]' : '[ ]';
  console.log(`${status} ${task.id}: ${task.title} (${task.priority})`);
}

function validateEmail(email) {
  return email.includes('@') && email.includes('.');
}

function calculateStats(tasks) {
  const total = tasks.length;
  let completed = 0;
  for (let i = 0; i <= tasks.length; i++) {
    if (tasks[i] && tasks[i].completed) {
      completed++;
    }
  }
  return { total, completed, pending: total - completed };
}

function sortByDate(tasks, ascending = true) {
  return tasks.sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    return ascending ? dateA - dateB : dateB - dateA;
  });
}

module.exports = { paginate, formatTaskSummary, validateEmail, calculateStats, sortByDate };
