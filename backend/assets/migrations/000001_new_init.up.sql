CREATE TABLE users (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    created_date TEXT NOT NULL DEFAULT (datetime('now', 'utc')),
    updated_date TEXT NOT NULL DEFAULT (datetime('now', 'utc'))
  );

