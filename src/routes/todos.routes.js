const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/dbHandler');

// GET all todos
router.get('/', (req, res) => {
    const db = readDB();
    res.status(200).json(db.todos);
});

// GET single todo
router.get('/:todoId', (req, res) => {
    const db = readDB();
    const todo = db.todos.find(t => t.id === parseInt(req.params.todoId));
    todo ? res.json(todo) : res.status(404).send("Todo not found");
});

// POST add todo
router.post('/add', (req, res) => {
    const db = readDB();
    const newTodo = { id: Date.now(), ...req.body };
    db.todos.push(newTodo);
    writeDB(db);
    res.status(201).json(newTodo);
});

// PUT update todo
router.put('/update/:todoId', (req, res) => {
    const db = readDB();
    const index = db.todos.findIndex(t => t.id === parseInt(req.params.todoId));
    if (index === -1) return res.status(404).send("Todo not found");

    db.todos[index] = { ...db.todos[index], ...req.body };
    writeDB(db);
    res.json(db.todos[index]);
});

// DELETE todo
router.delete('/delete/:todoId', (req, res) => {
    const db = readDB();
    const filteredTodos = db.todos.filter(t => t.id !== parseInt(req.params.todoId));
    if (db.todos.length === filteredTodos.length) return res.status(404).send("Todo not found");

    db.todos = filteredTodos;
    writeDB(db);
    res.send("Todo deleted successfully");
});

module.exports = router;
