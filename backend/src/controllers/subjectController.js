// Subjects of the logged-in student
const Subject = require('../models/Subject');
const Task = require('../models/Task');
const StudySession = require('../models/StudySession');
const AppError = require('../utils/AppError');
const pick = require('../utils/pick');

// GET /subjects
const getSubjects = async (req, res) => {
  const subjects = await Subject.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: subjects.length, data: subjects });
};

// POST /subjects
const createSubject = async (req, res) => {
  const { name, difficulty } = req.body || {};
  const subject = await Subject.create({ userId: req.user._id, name, difficulty });
  res.status(201).json({ success: true, message: 'Subject added', data: subject });
};

// PUT /subjects/:id
const updateSubject = async (req, res) => {
  const updates = pick(req.body || {}, ['name', 'difficulty']);

  if (Object.keys(updates).length === 0) {
    throw new AppError('Please provide name or difficulty to update', 400);
  }

  const subject = await Subject.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    updates,
    { new: true, runValidators: true }
  );

  if (!subject) throw new AppError('Subject not found', 404);

  res.json({ success: true, message: 'Subject updated', data: subject });
};

// DELETE /subjects/:id  (also deletes the tasks and study sessions of this subject)
const deleteSubject = async (req, res) => {
  const subject = await Subject.findOne({ _id: req.params.id, userId: req.user._id });
  if (!subject) throw new AppError('Subject not found', 404);

  await Task.deleteMany({ subjectId: subject._id });
  await StudySession.deleteMany({ subjectId: subject._id });
  await subject.deleteOne();

  res.json({ success: true, message: 'Subject deleted' });
};

module.exports = { getSubjects, createSubject, updateSubject, deleteSubject };
