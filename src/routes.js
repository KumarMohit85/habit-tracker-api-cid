const express = require('express');
const router = express.Router();

let habits = [];

router.get('/habits', (req, res) => res.json(habits));

router.post('/habits', (req, res) => {
    const { name } = req.body;
    const habit = { id: habits.length + 1, name, done: false };
    habits.push(habit);
    res.status(201).json(habit);
})

module.exports = router;