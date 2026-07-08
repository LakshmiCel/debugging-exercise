const { describe, it, before } = require('node:test');
const assert = require('node:assert');
const app = require('../src/server');

let baseUrl;

before(() => {
  const { server } = app;
  const addr = server.address();
  baseUrl = `http://localhost:${addr.port}`;
});

describe('Tasks API', () => {
  let createdTaskId;

  it('should create a task', async () => {
    const res = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Test task', priority: 'high' }),
    });
    assert.strictEqual(res.status, 201);
    const task = await res.json();
    assert.ok(task.id);
    assert.strictEqual(task.title, 'Test task');
    assert.strictEqual(task.priority, 'high');
    assert.strictEqual(task.completed, false);
    createdTaskId = task.id;
  });

  it('should reject task without title', async () => {
    const res = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priority: 'low' }),
    });
    assert.strictEqual(res.status, 400);
  });

  it('should reject invalid priority', async () => {
    const res = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Bad priority', priority: 'urgent' }),
    });
    assert.strictEqual(res.status, 400);
  });

  it('should list all tasks', async () => {
    const res = await fetch(`${baseUrl}/tasks`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.ok(Array.isArray(body.tasks));
    assert.ok(body.tasks.length >= 1);
    assert.ok(body.stats.total >= 1);
  });

  it('should get a task by id', async () => {
    const res = await fetch(`${baseUrl}/tasks/${createdTaskId}`);
    assert.strictEqual(res.status, 200);
    const task = await res.json();
    assert.strictEqual(task.id, createdTaskId);
  });

  it('should return 404 for unknown task', async () => {
    const res = await fetch(`${baseUrl}/tasks/99999`);
    assert.strictEqual(res.status, 404);
  });

  it('should update a task', async () => {
    const res = await fetch(`${baseUrl}/tasks/${createdTaskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Updated task', completed: true }),
    });
    assert.strictEqual(res.status, 200);
    const task = await res.json();
    assert.strictEqual(task.title, 'Updated task');
    assert.strictEqual(task.completed, true);
  });

  it('should return 404 when updating unknown task', async () => {
    const res = await fetch(`${baseUrl}/tasks/99999`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Nope' }),
    });
    assert.strictEqual(res.status, 404);
  });

  it('should calculate stats correctly', async () => {
    const res = await fetch(`${baseUrl}/tasks`);
    const body = await res.json();
    const completed = body.tasks.filter(t => t.completed).length;
    assert.strictEqual(body.stats.completed, completed);
  });

  it('should delete a task', async () => {
    const res = await fetch(`${baseUrl}/tasks/${createdTaskId}`, {
      method: 'DELETE',
    });
    assert.strictEqual(res.status, 200);
  });

  it('should return 404 when deleting unknown task', async () => {
    const res = await fetch(`${baseUrl}/tasks/99999`, {
      method: 'DELETE',
    });
    assert.strictEqual(res.status, 404);
  });
});
