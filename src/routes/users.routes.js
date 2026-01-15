const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/dbHandler');

// GET all users
router.get('/', (req, res) => {
    const db = readDB();
    res.status(200).json(db.users);
});

// GET single user
router.get('/:userId', (req, res) => {
    const db = readDB();
    const user = db.users.find(u => u.id === parseInt(req.params.userId));
    user ? res.json(user) : res.status(404).send("User not found");
});

// POST add user
router.post('/add', (req, res) => {
    const db = readDB();
    const newUser = { id: Date.now(), ...req.body };
    db.users.push(newUser);
    writeDB(db);
    res.status(201).json(newUser);
});

// PUT update user
router.put('/update/:userId', (req, res) => {
    const db = readDB();
    const index = db.users.findIndex(u => u.id === parseInt(req.params.userId));
    if (index === -1) return res.status(404).send("User not found");

    db.users[index] = { ...db.users[index], ...req.body };
    writeDB(db);
    res.json(db.users[index]);
});

// DELETE user
router.delete('/delete/:userId', (req, res) => {
    const db = readDB();
    const filteredUsers = db.users.filter(u => u.id !== parseInt(req.params.userId));
    if (db.users.length === filteredUsers.length) return res.status(404).send("User not found");
    
    db.users = filteredUsers;
    writeDB(db);
    res.send("User deleted successfully");
});

module.exports = router;
