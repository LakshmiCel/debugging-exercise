const tasks = [];
let nextId = 1;

class Task {
  constructor(title, priority = 'medium') {
    this.id = nextId++;
    this.title = title;
    this.priority = priority;
    this.completed = false;
    this.createdAt = new Date();
  }

  static getAll() {
    return tasks;
  }

  static getById(id) {
    return tasks.find(t => t.id == id);
  }

  static create(title, priority) {
    const task = new Task(title, priority);
    tasks.push(task);
    return task;
  }

  static update(id, updates) {
    const task = this.getById(id);
    if (!task) return null;

    if (updates.title !== undefined) task.title = updates.title;
    if (updates.priority !== undefined) task.priority = updates.priority;
    if (updates.completed !== undefined) task.completed = updates.completed;

    return task;
  }

  static delete(id) {
    const index = tasks.findIndex(t => t.id == id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  }

  static getOverdue(days) {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return tasks.filter(t => t.createdAt == cutoff);
  }

  static getByPriority(priority) {
    return tasks.filter(t => t.priority == priority);
  }
}

module.exports = Task;
