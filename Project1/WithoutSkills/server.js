// Personal Task Tracker - Express + SQLite backend
const path = require('path');
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3015;

// --- Database setup ---
const db = new Database(path.join(__dirname, 'tasks.db'));
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    description TEXT NOT NULL,
    status      TEXT NOT NULL DEFAULT 'Not Started',
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

const VALID_STATUSES = ['Not Started', 'In Progress', 'Done'];

// --- Middleware ---
app.use(express.json());
app.use(express.static(__dirname)); // serve index.html, styles.css, app.js

// --- API routes ---

// Create a task
app.post('/api/tasks', (req, res) => {
  const name = (req.body.name || '').trim();
  const description = (req.body.description || '').trim();

  if (!name || !description) {
    return res.status(400).json({ error: 'Task name and description are required.' });
  }

  const stmt = db.prepare(
    'INSERT INTO tasks (name, description, status) VALUES (?, ?, ?)'
  );
  const info = stmt.run(name, description, 'Not Started');
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(task);
});

// List all tasks
app.get('/api/tasks', (req, res) => {
  const tasks = db.prepare('SELECT * FROM tasks ORDER BY id DESC').all();
  res.json(tasks);
});

// Update a task's status
app.put('/api/tasks/:id/status', (req, res) => {
  const { status } = req.body;
  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  const result = db.prepare('UPDATE tasks SET status = ? WHERE id = ?')
    .run(status, req.params.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
  res.json(task);
});

app.listen(PORT, () => {
  console.log(`Personal Task Tracker running at http://localhost:${PORT}`);
});
