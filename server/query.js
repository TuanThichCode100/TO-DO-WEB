const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./tasks.db');

db.all("SELECT * FROM tasks WHERE done = 1", [], (err, rows) => {
  if (err) {
    console.error(err);
  } else {
    console.log('Completed tasks count:', rows.length);
    console.log('Completed tasks:', rows);
  }
  db.close();
});
