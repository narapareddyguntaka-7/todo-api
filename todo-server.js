// Todo API by Narapa: create, read, update and delete tasks
require('dotenv').config();              // 1️⃣ very first line
const express = require('express');
const mongoose = require('mongoose');
const todoRoutes = require('./routes/todos');
const authRoutes = require('./routes/auth');
const { protect } = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// 🏗️ build the shop
const app = express();

// 💌 open the letters first
app.use(express.json());
// ...your logger middleware stays here...

// 🛣️ routes
app.use('/todos', protect, todoRoutes);
app.use('/auth', authRoutes);

// 🧯 error handlers: ALWAYS last, only ONCE
app.use(notFound);
app.use(errorHandler);

// 2️⃣ Connect FIRST, then open the shop
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(3000, () => console.log('Todo shop is open at http://localhost:3000'));
  })
  .catch((err) => console.log('❌ DB error:', err.message));