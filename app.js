require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const todoRoutes = require('./routes/todos');

const app = express();
app.use(express.json());
// your logger middleware here

app.use('/todos', todoRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(3000, () => console.log('🚀 Server on http://localhost:3000'));
  })
  .catch((err) => console.log('❌ DB error:', err.message));

