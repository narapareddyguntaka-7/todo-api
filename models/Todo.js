const mongoose = require('mongoose');

// A schema is like a form: every todo MUST look like this
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,               // removes extra spaces
    },
    done: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],  // only these 3 allowed
      default: 'medium',
    },
    owner: {
  type: mongoose.Schema.Types.ObjectId,   // a MongoDB id...
  ref: 'User',                            // ...that points to a User
  required: true,
},
  },
  { timestamps: true }   // adds createdAt & updatedAt automatically 🎁
);

module.exports = mongoose.model('Todo', todoSchema);