const Todo = require('../models/Todo');

// Little helper: makes an error that remembers its status code
const makeError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// GET /todos → get all todos
const getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    next(err); // 🧯 send problem to the manager
  }
};

// GET /todos/:id → get one todo
const getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) throw makeError('Todo not found', 404);
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// POST /todos → add a todo
const createTodo = async (req, res, next) => {
  try {
    const { title, priority } = req.body;
    if (!title) throw makeError('Title is required', 400);
    const todo = await Todo.create({ title, priority });
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
};

// PUT /todos/:id → change a todo
const updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,           // give back the UPDATED todo
      runValidators: true, // still check the rules from the model
    });
    if (!todo) throw makeError('Todo not found', 404);
    res.json(todo);
  } catch (err) {
    next(err);
  }
};

// DELETE /todos/:id → remove a todo
const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) throw makeError('Todo not found', 404);
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTodos, getTodo, createTodo, updateTodo, deleteTodo };