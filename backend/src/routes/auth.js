const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'agritech_secret_jwt_key_2026';

const signToken = (id) =>
  jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' });

// In-memory fallback database for local offline mode
const memoryUserDb = new Map();

// Seed initial demo users into memory store
memoryUserDb.set('9848011223', {
  _id: 'demo_farmer_101',
  name: 'Ramesh Reddy (Farmer)',
  email: 'ramesh.farmer@agritech.in',
  phone: '9848011223',
  passwordHash: '$2a$12$KIXH/0Z9a9d7z7J.Z7.6n.V5rO.H5h.X0y.K.Z.Y.Z', // password: '123'
  plainPassword: '123',
  roles: ['farmer'],
  village: 'Rampur',
  district: 'Warangal'
});

memoryUserDb.set('9848099887', {
  _id: 'demo_provider_202',
  name: 'Sri Krishna Farm Machinery',
  email: 'srikrishna.machinery@agritech.in',
  phone: '9848099887',
  passwordHash: '$2a$12$KIXH/0Z9a9d7z7J.Z7.6n.V5rO.H5h.X0y.K.Z.Y.Z',
  plainPassword: '123',
  roles: ['provider'],
  village: 'Hanamkonda',
  district: 'Warangal'
});

// Clean phone string helper (removes spaces, dashes, +91)
function sanitizePhone(phoneStr) {
  if (!phoneStr) return '';
  return phoneStr.replace(/\D/g, '').slice(-10);
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, roles, village, district } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name is required.' });
    }
    if (!phone || !phone.trim()) {
      return res.status(400).json({ error: 'Mobile phone number is required.' });
    }
    if (!password || !password.trim()) {
      return res.status(400).json({ error: 'Password is required.' });
    }

    const cleanPhone = sanitizePhone(phone);
    const userEmail = email && email.trim() ? email.trim() : `${name.toLowerCase().replace(/\s+/g, '.')}@agritech.in`;

    // 1. Try MongoDB DB first
    try {
      const existingUser = await User.findOne({ phone: cleanPhone });
      if (existingUser) {
        return res.status(409).json({ error: 'An account with this phone number already exists. Please Sign In.' });
      }

      const user = await User.create({
        name: name.trim(),
        email: userEmail,
        phone: cleanPhone,
        password: password.trim(),
        roles: roles && roles.length > 0 ? roles : ['farmer'],
        village: village || '',
        district: district || ''
      });

      const token = signToken(user._id);

      return res.status(201).json({
        message: 'Registration successful!',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          roles: user.roles,
          village: user.village,
          district: user.district
        }
      });
    } catch (mongoErr) {
      console.warn('MongoDB query failed, using resilient fallback store:', mongoErr.message);

      if (memoryUserDb.has(cleanPhone)) {
        return res.status(409).json({ error: 'An account with this phone number already exists. Please Sign In.' });
      }

      const newUser = {
        _id: 'user_' + Date.now(),
        name: name.trim(),
        email: userEmail,
        phone: cleanPhone,
        plainPassword: password.trim(),
        roles: roles && roles.length > 0 ? roles : ['farmer'],
        village: village || '',
        district: district || ''
      };

      memoryUserDb.set(cleanPhone, newUser);
      const token = signToken(newUser._id);

      return res.status(201).json({
        message: 'Registration successful!',
        token,
        user: newUser
      });
    }
  } catch (error) {
    console.error('Registration Error:', error.message);
    res.status(500).json({ error: error.message || 'Registration failed.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !phone.trim()) {
      return res.status(400).json({ error: 'Phone number is required.' });
    }
    if (!password || !password.trim()) {
      return res.status(400).json({ error: 'Password is required.' });
    }

    const cleanPhone = sanitizePhone(phone);

    // 1. Try MongoDB DB first
    try {
      const user = await User.findOne({ phone: cleanPhone });
      if (user) {
        const isMatch = await user.comparePassword(password.trim());
        if (!isMatch) {
          return res.status(401).json({ error: 'Invalid password. Please check your credentials.' });
        }

        const token = signToken(user._id);
        return res.json({
          message: 'Login successful!',
          token,
          user: {
            id: user._id,
            name: user.name,
            email: user.email || `${user.name.toLowerCase().replace(/\s+/g, '.')}@agritech.in`,
            phone: user.phone,
            roles: user.roles,
            village: user.village,
            district: user.district
          }
        });
      }
    } catch (mongoErr) {
      console.warn('MongoDB query failed, falling back to memory database:', mongoErr.message);
    }

    // 2. Fallback memory store check
    const memUser = memoryUserDb.get(cleanPhone);
    if (memUser) {
      if (memUser.plainPassword && memUser.plainPassword !== password.trim()) {
        return res.status(401).json({ error: 'Invalid password. Please check your credentials.' });
      }

      const token = signToken(memUser._id);
      return res.json({
        message: 'Login successful!',
        token,
        user: {
          id: memUser._id,
          name: memUser.name,
          email: memUser.email || `${memUser.name.toLowerCase().replace(/\s+/g, '.')}@agritech.in`,
          phone: memUser.phone,
          roles: memUser.roles,
          village: memUser.village,
          district: memUser.district
        }
      });
    }

    return res.status(401).json({ error: 'No account found with this phone number. Please register first.' });
  } catch (error) {
    console.error('Login Error:', error.message);
    res.status(500).json({ error: error.message || 'Login failed.' });
  }
});

module.exports = router;
