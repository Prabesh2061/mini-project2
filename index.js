import express from 'express';
import dotenv from 'dotenv/config';
import connectDB from './config/dbConnection.js';
import createStudent from './routes/createStudent.js';
import readStudent from './routes/readStudent.js';
import updateStudent from './routes/updateStudent.js';
import deleteStudent from './routes/deleteStudent.js';

const app = express();
const PORT = process.env.PORT || 3004;

// connecting to the database
connectDB();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('The application is working use the api calls to check!');
});

app.use('/api/students', createStudent, readStudent, updateStudent, deleteStudent);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});