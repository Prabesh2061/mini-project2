import express from 'express';
import student from '../models/studentModel.js';

const router = express.Router();

// Route to delete a student by ID
// @desc   delete a student
// @route  DELETE /api/students/:id
// @access public
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deletedStudent = await student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;