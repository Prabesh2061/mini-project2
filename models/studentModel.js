import mongoose from 'mongoose';

const studentSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name']
  },
  email: {
    type: String,
    match: [/\S+@\S+\.\S+/, 'Please use a valid email address'],
    unique: [true, 'Email already exists']
  },
  course: {
    type: String,
    required: [true, 'Please add the course name']
  },
  gpa: {
    type: Number,
    min: [0, 'GPA cannot be less than 0'],
    max: [4, 'GPA cannot be more than 4'],
    required: [true, 'Please add a GPA']
  },
  date_graduated: {
    type: Date,
  }
});

const student = mongoose.model('Student', studentSchema);
export default student;