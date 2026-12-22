const express = require("express");
const db = require("./database.js");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "../Frontend")));
const port = 3000;

app.get("/cards", (req, res) => {
  const sql = "select * from cards";
  db.all(sql, (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: "cannot load data",
      });
    }
    return res.status(200).json({
      message: "Retrieved all values",
      data: rows,
    });
  });
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
