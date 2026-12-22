const sqlite3 = require("sqlite3");

const db = new sqlite3.Database("./cards.sqlite");

db.run(
  "create table  if not exists cards(id integer primary key autoincrement, emoji text not null)",
);

module.exports = db;
