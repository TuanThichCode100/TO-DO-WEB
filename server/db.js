const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./tasks.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      due TEXT,
      done INTEGER DEFAULT 0,
      createdAt TEXT NOT NULL
    )
  `);

  // Create indexes for better performance
  db.run(`CREATE INDEX IF NOT EXISTS idx_tasks_createdAt ON tasks(createdAt DESC)`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_tasks_done ON tasks(done)`);
  db.run(`CREATE INDEX IF NOT EXISTS idx_tasks_due ON tasks(due)`);
});

module.exports = db;
