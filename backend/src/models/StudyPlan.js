// StudyPlan collection (ER: StudyPlan). PK = _id (planId), FK = userId -> User
// The collection is created now; the AI plan APIs are planned for Week 08.
const mongoose = require('mongoose');

const studyPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    hoursPerDay: {
      type: Number,
      required: [true, 'Hours per day is required'],
      min: [1, 'Hours per day must be at least 1'],
      max: [16, 'Hours per day cannot be more than 16'],
    },
    aiSummary: {
      type: String,
      default: '',
    },
    isSaved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } // adds createdAt
);

module.exports = mongoose.model('StudyPlan', studyPlanSchema);
