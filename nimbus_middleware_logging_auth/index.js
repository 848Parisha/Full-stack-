// index.js - Express server setup
const express = require('express');
const logger = require('./middleware/logger');
const auth = require('./middleware/auth');

const app = express();
const PORT = 3000;

// Apply logging middleware globally
app.use(logger);

// Public route
app.get('/public', (req, res) => {
  res.json({ message: 'This is a public route. No authentication required.' });
});

// Protected route
app.get('/protected', auth, (req, res) => {
  res.json({ message: 'Access granted! You are authorized.' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
