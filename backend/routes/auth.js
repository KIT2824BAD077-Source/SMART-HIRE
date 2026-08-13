const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { db } = require('../database');
const { JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

// Register
router.post('/register', (req, res) => {
  const { email, password, full_name, role } = req.body;
  if (!email || !password || !full_name || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (!['jobseeker', 'recruiter'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  const existing = db.prepare('SELECT id FROM users WHERE email=?').get(email);
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const hashedPwd = bcrypt.hashSync(password, 10);
  const userId = uuidv4();
  
  try {
    db.prepare('INSERT INTO users (id,email,password,role,full_name) VALUES (?,?,?,?,?)').run(userId, email, hashedPwd, role, full_name);
    
    if (role === 'jobseeker') {
      db.prepare('INSERT INTO jobseeker_profiles (id,user_id) VALUES (?,?)').run(uuidv4(), userId);
    } else if (role === 'recruiter') {
      db.prepare('INSERT INTO recruiter_profiles (id,user_id) VALUES (?,?)').run(uuidv4(), userId);
    }

    const token = jwt.sign({ id: userId, email, role, full_name }, JWT_SECRET, { expiresIn: '7d' });
    const user = db.prepare('SELECT id,email,role,full_name,avatar,created_at FROM users WHERE id=?').get(userId);
    
    res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const user = db.prepare('SELECT * FROM users WHERE email=?').get(email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  if (!user.is_active) return res.status(403).json({ error: 'Account suspended' });

  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, full_name: user.full_name }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...safeUser } = user;
  
  res.json({ token, user: safeUser });
});

// Get current user
router.get('/me', (req, res) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'No token' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = db.prepare('SELECT id,email,role,full_name,avatar,is_active,created_at FROM users WHERE id=?').get(decoded.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Change password
router.post('/change-password', (req, res) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'No token' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const { current_password, new_password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE id=?').get(decoded.id);
    if (!bcrypt.compareSync(current_password, user.password)) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }
    const hashed = bcrypt.hashSync(new_password, 10);
    db.prepare('UPDATE users SET password=? WHERE id=?').run(hashed, decoded.id);
    res.json({ message: 'Password changed successfully' });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;
