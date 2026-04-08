const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let todos = [];

// Add TODO
app.post("/add", (req, res) => {
    todos.push(req.body.task);
    res.json({ message: "Task added" });
});

// Get TODOs
app.get("/tasks", (req, res) => {
    res.json(todos);
});

// Delete TODO
app.post("/delete", (req, res) => {
    const index = req.body.index;
    todos.splice(index, 1);
    res.json({ message: "Task deleted" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});