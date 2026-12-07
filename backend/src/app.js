// Express app: middleware, routes and error handling.
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const subjectRoutes = require('./routes/subjectRoutes');
const taskRoutes = require('./routes/taskRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Load all models so every collection from the ER diagram is created in MongoDB
require('./models/User');
require('./models/Subject');
require('./models/Task');
require('./models/StudyPlan');
require('./models/StudySession');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ success: true, message: 'AI Smart Study Planner API is running' });
});

// Routes (paths follow the API Design in the Week 04 System Design document)
app.use('/', authRoutes);          // /register, /login, /logout
app.use('/profile', userRoutes);   // /profile
app.use('/subjects', subjectRoutes);
app.use('/tasks', taskRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/admin', adminRoutes);

// Unknown route -> 404, then the central error handler
app.use(notFound);
app.use(errorHandler);

module.exports = app;
