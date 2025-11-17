const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001; // Use 5001 to avoid React's 3000

// Middleware
app.use(cors()); // Allows cross-origin requests
app.use(express.json()); // Allows us to parse JSON in request bodies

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