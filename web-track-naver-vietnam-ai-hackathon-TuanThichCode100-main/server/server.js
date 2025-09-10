const express = require('express');
const cors = require('cors');
const db = require('./db');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Get all tasks with pagination
app.get('/tasks', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const offset = (page - 1) * limit;

  // First get total count
  db.get('SELECT COUNT(*) as total FROM tasks', [], (err, countRow) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    // Then get paginated results
    db.all('SELECT * FROM tasks ORDER BY createdAt DESC LIMIT ? OFFSET ?', [limit, offset], (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      // Convert done from integer to boolean
      const tasks = rows.map(row => ({
        ...row,
        done: row.done === 1
      }));

      res.json({
        tasks,
        pagination: {
          page,
          limit,
          total: countRow.total,
          pages: Math.ceil(countRow.total / limit)
        }
      });
    });
  });
});

// Create a new task
app.post('/tasks', (req, res) => {
  const { title, description, due } = req.body;
  const id = uuidv4();
  const createdAt = new Date().toISOString();
  const done = 0;

  const sql = 'INSERT INTO tasks (id, title, description, due, done, createdAt) VALUES (?, ?, ?, ?, ?, ?)';
  const params = [id, title, description || '', due || null, done, createdAt];

  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({ id, title, description, due, done: false, createdAt });
  });
});

// Update a task
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, due, done } = req.body;

  const sql = `
    UPDATE tasks
    SET title = COALESCE(?, title),
        description = COALESCE(?, description),
        due = COALESCE(?, due),
        done = COALESCE(?, done)
    WHERE id = ?
  `;
  const doneInt = done === undefined ? undefined : (done ? 1 : 0);
  const params = [title, description, due, doneInt, id];

  db.run(sql, params, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    // Fetch the updated task from database
    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (!row) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }

      // Convert done from integer to boolean
      const updatedTask = {
        ...row,
        done: row.done === 1
      };

      res.json(updatedTask);
    });
  });
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE id = ?', id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }
    res.status(204).send();
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
