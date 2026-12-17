const User = require('../models/User');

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

module.exports = { register };