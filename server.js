const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Student CRUD API!");
});

// In-memory storage for students
let students = [];

// ✅ CREATE
app.post("/add", (req, res) => {
  const student = req.body;
  student.id = students.length + 1;
  students.push(student);
  console.log(students); // will print in terminal
  res.send("Student added successfully!");
});


// ✅ READ
app.get("/students", (req, res) => {
  res.json(students);
});

// ✅ UPDATE
app.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...req.body };
    res.send("Student updated successfully!");
  } else {
    res.status(404).send("Student not found!");
  }
});

// ✅ DELETE
app.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  students = students.filter(s => s.id !== id);
  res.send("Student deleted successfully!");
});

// ✅ Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});

