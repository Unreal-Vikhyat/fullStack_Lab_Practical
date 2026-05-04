const express = require("express");
const app = express();

app.use(express.json());

// Simple in-memory data
let users = [];
let tasks = [];

// ===== Register User =====
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  users.push({
    id: users.length + 1,
    name,
    email,
    password
  });

  res.send("User Registered");
});

// ===== Login User =====
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.send("Invalid Credentials");
  }

  res.send("Login Successful");
});

// ===== Add Task =====
app.post("/add-task", (req, res) => {
  const { userId, title } = req.body;

  tasks.push({
    id: tasks.length + 1,
    userId,
    title,
    status: "pending"
  });

  res.send("Task Added");
});

// ===== Get Tasks =====
app.get("/tasks/:userId", (req, res) => {
  const userTasks = tasks.filter(t => t.userId == req.params.userId);
  res.send(userTasks);
});

// ===== Get Pending Tasks =====
app.get("/pending/:userId", (req, res) => {
  const pending = tasks.filter(
    t => t.userId == req.params.userId && t.status === "pending"
  );

  res.send(pending);
});

// ===== Start Server =====
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
