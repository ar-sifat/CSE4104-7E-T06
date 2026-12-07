// A simple error with an HTTP status code, e.g. new AppError('Subject not found', 404)
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = AppError;
