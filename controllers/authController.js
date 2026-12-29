const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const makeError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// POST /auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw makeError('Name, email and password are required', 400);
    }

    const existing = await User.findOne({ email });
    if (existing) throw makeError('Email already registered', 400);

    const user = await User.create({ name, email, password });

    // Send back the user WITHOUT the password
    res.status(201).json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err); // 🧯 manager handles problems
  }
};
// POST /auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw makeError('Email and password are required', 400);
    }

    // 1️⃣ Find the user. We must ASK for the password, because select:false hides it
    const user = await User.findOne({ email }).select('+password');

    // 2️⃣ Same message for "no user" and "wrong password" (don't help hackers!)
    if (!user) throw makeError('Invalid email or password', 401);

    // 3️⃣ Blend what they typed and compare the smoothies 🥤
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw makeError('Invalid email or password', 401);

    // 4️⃣ Make the wristband 🎟️
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register , login };