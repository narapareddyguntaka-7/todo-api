const express = require('express');
const mongoose = require('mongoose');
const Todo = require('../models/Todo');

const router = express.Router();

// Helper: is this a real MongoDB id?
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// 📖 GET all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 }); // newest first
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📖 GET one todo
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ error: 'Invalid id' });

  try {
    const todo = await Todo.findById(id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✍️ POST: create a todo
router.post('/', async (req, res) => {
  try {
    const { title, priority } = req.body;
    const todo = await Todo.create({ title, priority });
    res.status(201).json(todo);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
});

// ✏️ PUT: update a todo
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ error: 'Invalid id' });

  try {
    const { title, done, priority } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      id,
      { title, done, priority },
      { new: true, runValidators: true } // return the UPDATED todo + check rules
    );
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
});

// 🗑️ DELETE a todo
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.status(400).json({ error: 'Invalid id' });

  try {
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo deleted', todo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;