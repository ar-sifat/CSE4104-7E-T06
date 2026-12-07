// Entry point: load settings, connect to MongoDB, then start the server.
require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error('MONGO_URI and JWT_SECRET must be set in the .env file');
  process.exit(1);
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});

// Log unexpected errors instead of failing silently
process.on('unhandledRejection', (err) => {
  console.error('Unhandled error:', err.message);
});
