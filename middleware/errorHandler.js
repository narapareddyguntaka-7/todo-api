// 🚪 For URLs that don't exist, like /pizza
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// 🧯 The manager: catches EVERY error
const errorHandler = (err, req, res, next) => {
  console.error('❌', err.message);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong';

  // Bad ID like /todos/abc (not a real MongoDB ID)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid todo ID';
  }

  // Data broke a rule in your Mongoose model
  if (err.name === 'ValidationError') {
    statusCode = 400;
  }
    // Fake or broken wristband
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token, please log in again';
  }

  // Wristband too old
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired, please log in again';
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = { notFound, errorHandler };