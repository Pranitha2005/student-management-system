const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./database.db");

db.run(`
CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  course TEXT
)
`);

app.get("/students", (req, res) => {
  db.all("SELECT * FROM students", [], (err, rows) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(rows);
    }
  });
});

app.post("/students", (req, res) => {
  const { name, email, course } = req.body;
  db.run(
    "INSERT INTO students (name, email, course) VALUES (?,?,?)",
    [name, email, course],
    function () {
      res.json({ id: this.lastID });
    }
  );
});

app.delete("/students/:id", (req, res) => {
  db.run("DELETE FROM students WHERE id = ?", req.params.id, () => {
    res.json({ success: true });
  });
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
