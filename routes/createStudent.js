import express from 'express';
import student from '../models/studentModel.js';

const router = express.Router();

// Route to create a new student
// @desc   Add a student
// @route  POST /api/students
// @access public
router.post('/', async (req, res) => {
  const { name, email, course, gpa, date_graduated } = req.body;
  try {
    const newStudent = new student({
      name,
      email,
      course,
      gpa,
      date_graduated
    });

    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;