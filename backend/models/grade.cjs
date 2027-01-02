const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  course:     { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  student:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  teacher:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  score:      { type: Number, min: 0, max: 20, required: true },
  evaluation: String,
}, { timestamps: true });

// one grade per student per course
gradeSchema.index({ course: 1, student: 1 }, { unique: true });

module.exports = mongoose.model('Grade', gradeSchema);