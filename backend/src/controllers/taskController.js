// Assignments & Exams (tasks) of the logged-in student
const Task = require('../models/Task');
const Subject = require('../models/Subject');
const AppError = require('../utils/AppError');
const pick = require('../utils/pick');

// Make sure the subject exists and belongs to this student
const checkSubject = async (subjectId, userId) => {
  if (!subjectId) throw new AppError('Subject is required', 400);
  if (typeof subjectId !== 'string') throw new AppError('Invalid subjectId', 400);
  const subject = await Subject.findOne({ _id: subjectId, userId });
  if (!subject) throw new AppError('Subject not found', 404);
};

// GET /tasks  (optional filters: ?status=Pending&type=Exam)
const getTasks = async (req, res) => {
  const filter = { userId: req.user._id, ...pick(req.query || {}, ['status', 'type']) };

  const tasks = await Task.find(filter)
    .populate('subjectId', 'name difficulty')
    .sort({ deadline: 1 });

  res.json({ success: true, count: tasks.length, data: tasks });
};

// POST /tasks
const createTask = async (req, res) => {
  const body = req.body || {};
  await checkSubject(body.subjectId, req.user._id);

  const task = await Task.create({
    userId: req.user._id,
    ...pick(body, ['subjectId', 'title', 'type', 'deadline', 'estimatedHours']),
  });

  res.status(201).json({ success: true, message: 'Task added', data: task });
};

// PUT /tasks/:id  (edit details or change status)
const updateTask = async (req, res) => {
  const updates = pick(req.body || {}, [
    'subjectId', 'title', 'type', 'deadline', 'estimatedHours', 'status',
  ]);

  if (Object.keys(updates).length === 0) {
    throw new AppError('Please provide at least one field to update', 400);
  }
  if (updates.subjectId) await checkSubject(updates.subjectId, req.user._id);

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    updates,
    { new: true, runValidators: true }
  );

  if (!task) throw new AppError('Task not found', 404);

  res.json({ success: true, message: 'Task updated', data: task });
};

// DELETE /tasks/:id
const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!task) throw new AppError('Task not found', 404);

  res.json({ success: true, message: 'Task deleted' });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
