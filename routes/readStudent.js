import express from 'express';
import student from '../models/studentModel.js';

const router = express.Router();

// Route to read all students
// @desc   get all student
// @route  GET /api/students
// @access public
router.get('/', async (req, res) => {
  try {
    const students = await student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Route to read a student by ID
// @desc   get a specific student
// @route  GET /api/students/:id
// @access public
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const foundStudent = await student.findById(id);
    if (!foundStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json(foundStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;