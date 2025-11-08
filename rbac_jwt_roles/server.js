const express = require('express');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const cors = require('cors');
const bodyParser = require('body-parser');

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'mysecretkey';

// Hardcoded users with roles
const users = [
  { username: 'admin', password: 'admin123', role: 'Admin' },
  { username: 'moderator', password: 'mod123', role: 'Moderator' },
  { username: 'user', password: 'user123', role: 'User' }
];

// Login Route - issues JWT token with role
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const foundUser = users.find(u => u.username === username && u.password === password);

  if (!foundUser) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  const token = jwt.sign({ username: foundUser.username, role: foundUser.role }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ message: 'Login successful', token });
});

// JWT Verification Middleware
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(403).json({ error: 'No token provided' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(403).json({ error: 'Token missing' });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Invalid token' });
    req.user = decoded;
    next();
  });
}

// Role Authorization Middleware
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
    }
    next();
  };
}

// Routes
app.get('/', (req, res) => {
  res.send('Welcome to the Role-Based Access Control API!');
});

// User profile route (accessible to all logged-in users)
app.get('/profile', verifyToken, authorizeRoles('User', 'Admin', 'Moderator'), (req, res) => {
  res.json({ message: `Hello ${req.user.username}, this is your profile.` });
});

// Moderator management route
app.get('/moderator', verifyToken, authorizeRoles('Moderator', 'Admin'), (req, res) => {
  res.json({ message: `Hello ${req.user.username}, this is the moderator panel.` });
});

// Admin-only dashboard
app.get('/admin', verifyToken, authorizeRoles('Admin'), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.username}, this is your dashboard.` });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
