const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "students.json");

// Robustness: Ensure students.json exists
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
    console.log("Created missing students.json file.");
}

// Get all students
app.get("/students", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to read data" });
  }
});

// Add student
app.post("/students", (req, res) => {
  try {
    const students = JSON.parse(fs.readFileSync(DATA_FILE));
    students.push(req.body);
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
    res.json({ message: "Student added successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save data" });
  }
});

// Delete student
app.delete("/students/:id", (req, res) => {
  try {
    let students = JSON.parse(fs.readFileSync(DATA_FILE));
    students = students.filter(s => s.id != req.params.id);
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete data" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
