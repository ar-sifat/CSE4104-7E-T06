// Dashboard: task counts and upcoming deadlines
const Task = require('../models/Task');

// GET /dashboard
const getDashboard = async (req, res) => {
  const userId = req.user._id;

  const totalTasks = await Task.countDocuments({ userId });
  const completedTasks = await Task.countDocuments({ userId, status: 'Completed' });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingDeadlines = await Task.find({
    userId,
    status: 'Pending',
    deadline: { $gte: today },
  })
    .populate('subjectId', 'name')
    .sort({ deadline: 1 })
    .limit(5);

  res.json({
    success: true,
    data: {
      totalTasks,
      completedTasks,
      pendingTasks: totalTasks - completedTasks,
      upcomingDeadlines,
    },
  });
};

module.exports = { getDashboard };
