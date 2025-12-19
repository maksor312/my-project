const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('DB error:', err);
  } else {
    console.log('SQLite database connected:', dbPath);
  }
});

db.serialize(() => {
  db.run(`
  CREATE TABLE IF NOT EXISTS interns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      status TEXT,
      responsiblePerson TEXT,
      tags TEXT,
      startDate TEXT,
      duration INTEGER,
      email TEXT UNIQUE,
	  assigned_to INTEGER,
	  FOREIGN KEY (assigned_to) REFERENCES users(id)
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Table "interns" is ready!');
    }
  });
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Table "users" is ready!');
  }
});
});

module.exports = db;