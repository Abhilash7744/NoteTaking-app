const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db'); // 1. Import the connection
require('dotenv').config(); // 2. Import and run dotenv

// 3. Connect to database
connectDB();

const app = express();
const PORT = process.env.PORT || 5001; 

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Simple test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// --- Dummy Notes Routes ---
// We will move these to their own file later

// GET all notes
app.get('/api/notes', (req, res) => {
  console.log('GET /api/notes');
  res.json([{ id: 1, title: 'Test Note', content: 'This is a dummy note.' }]);
});

// POST a new note
app.post('/api/notes', (req, res) => {
  console.log('POST /api/notes', req.body);
  res.status(201).json({ message: 'Note created', note: req.body });
});

// ----------------------------

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});