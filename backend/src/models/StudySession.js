// StudySession collection (ER: StudySession).
// PK = _id (sessionId), FK = planId -> StudyPlan, FK = subjectId -> Subject
const mongoose = require('mongoose');

const studySessionSchema = new mongoose.Schema(
  {
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'StudyPlan',
      required: true,
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
    },
    day: {
      type: Number,
      required: [true, 'Day is required'],
      min: [1, 'Day must be between 1 and 7'],
      max: [7, 'Day must be between 1 and 7'],
    },
    hours: {
      type: Number,
      required: [true, 'Hours is required'],
      min: [0.5, 'Hours must be at least 0.5'],
    },
    aiReason: {
      type: String,
      default: '',
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudySession', studySessionSchema);
