const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    // 1️⃣ Look for the wristband in the header
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      const error = new Error('Please log in first');
      error.statusCode = 401;
      throw error;
    }

    // 2️⃣ Take just the token part: "Bearer eyJhb..." → "eyJhb..."
    const token = header.split(' ')[1];

    // 3️⃣ Check the secret stamp (throws an error if fake or expired)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Does this user still exist?
    const user = await User.findById(decoded.id);
    if (!user) {
      const error = new Error('User no longer exists');
      error.statusCode = 401;
      throw error;
    }

    // 5️⃣ Remember who this is, for the next chef
    req.user = user;

    // 6️⃣ Let them through!
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { protect };