// index.js - JWT Banking API
const express = require('express');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const auth = require('./middleware/auth');

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// Simulated user and account data
const USER = { username: 'admin', password: 'password123' };
let accountBalance = 1000;

// Login route - returns JWT token
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    return res.json({ message: 'Login successful', token });
  } else {
    return res.status(401).json({ error: 'Invalid username or password' });
  }
});

// Protected banking routes
app.get('/balance', auth, (req, res) => {
  res.json({ balance: accountBalance });
});

app.post('/deposit', auth, (req, res) => {
  const { amount } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid deposit amount' });
  }
  accountBalance += amount;
  res.json({ message: `Deposited $${amount}`, newBalance: accountBalance });
});

app.post('/withdraw', auth, (req, res) => {
  const { amount } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid withdrawal amount' });
  }
  if (amount > accountBalance) {
    return res.status(400).json({ error: 'Insufficient balance' });
  }
  accountBalance -= amount;
  res.json({ message: `Withdrew $${amount}`, newBalance: accountBalance });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
