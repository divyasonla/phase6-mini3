require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const Progress = require('./models/Progress');

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.post('/progress', async (req, res) => {
  try {
    const student_name = req.body.student_name;
    const course_name = req.body.course_name;
    const completion = req.body.completion;
    const newProgress = new Progress({ student_name, course_name, completion });
    // console.log('Request body:', req.body);
    // console.log('Saving progress data...');
    await newProgress.save();
    res.status(201).json({ message: 'Progress submitted successfully' });
  } catch (error) {
    console.error('Error saving progress:', error);
    res.status(500).json({ error: 'Failed to submit progress' });
  }
});

app.get('/progress', async (req, res) => {
  try {
    const progressList = await Progress.find();
    res.status(200).json(progressList);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Progress Tracker is running on http://localhost:${PORT}`);
});