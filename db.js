require('dotenv').config();
const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB!');
  } catch (err) {
    console.error('Connection failed:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;