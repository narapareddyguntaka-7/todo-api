const Todo = require('../models/Todo');

const makeError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// GET /todos → only MY todos
const getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find({ owner: req.user._id });
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

// GET /todos/:id → one todo, only if it's MINE
const getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, owner: req.user._id });
    if (!todo) throw makeError('Todo not found', 404);
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// POST /todos → add a todo with MY label
const createTodo = async (req, res, next) => {
  try {
    const { title, priority } = req.body;
    if (!title) throw makeError('Title is required', 400);
    const todo = await Todo.create({
      title,
      priority,
      owner: req.user._id,     // 🏷️ from the wristband, NOT from the body
    });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

// PUT /todos/:id → change a todo, only if it's MINE
const updateTodo = async (req, res, next) => {
  try {
    // Remove 'owner' and '_id' so nobody can steal or re-label a todo
    const { owner, _id, ...updates } = req.body;

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!todo) throw makeError('Todo not found', 404);
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// DELETE /todos/:id → remove a todo, only if it's MINE
const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });
    if (!todo) throw makeError('Todo not found', 404);
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTodos, getTodo, createTodo, updateTodo, deleteTodo };