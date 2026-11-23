const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  priority: { type: String, default: 'low' },
  done: { type: Boolean, default: false },
});

module.exports = mongoose.model('Todo', todoSchema);