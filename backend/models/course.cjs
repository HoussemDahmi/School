const mongoose= require('mongoose');

const teachingFields = [
  "Mathematics",
  "Physics/Chemistry",
  "Computer Science",
  "Languages",
  "History/Geography",
  "Economics",
  "Physical Education",
];

const courseSchema= new mongoose.Schema({
    title: {type: String, required: true},
    field: {type: String, enum: teachingFields},
    description: String,
    duration: String,
    picture: String,
    teachers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

})

module.exports = mongoose.model('Course', courseSchema);