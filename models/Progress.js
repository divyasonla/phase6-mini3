const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  student_name: {
    type: String,
    required: true,
  },
  course_name: {
    type: String,
    required: true,
  },
  completion: {
    type: Number,
    required: true,
    min: 1,
    max: 100,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Progress = mongoose.model('Progress', progressSchema);

module.exports = Progress;
