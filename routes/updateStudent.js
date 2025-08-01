import express from 'express';
import student from '../models/studentModel.js';

const router = express.Router();

// Route to update a student by ID
// @desc   update a student info
// @route  PUT /api/students/:id
// @access public
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, course, gpa, date_graduated } = req.body;
  try {
    const updatedStudent = await student.findByIdAndUpdate(
      id,
      { name, email, course, gpa, date_graduated },
      { new: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;