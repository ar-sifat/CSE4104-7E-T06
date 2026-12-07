// Central error handling, so the server never crashes on a bad request.

// Route not found
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

// All errors end up here
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Server error';

  // Invalid JSON in the request body
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON in request body';
  }

  // Mongoose validation error (required field missing, wrong value, etc.)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  // Wrong id format, e.g. /subjects/abc
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // Duplicate value (unique field)
  if (err.code === 11000) {
    statusCode = 409;
    const fields = Object.keys(err.keyValue || {});
    if (fields.includes('email')) message = 'Email is already registered';
    else if (fields.includes('name')) message = 'You already have a subject with this name';
    else message = 'Duplicate value';
  }

  if (statusCode === 500) {
    console.error(err); // show real server errors in the terminal
    message = 'Something went wrong on the server';
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
