import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();

// The token says who the user is for 7 days. The browser sends it back on every request.
function createToken(user) {
  return jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// POST /api/auth/register  { name, email, password, city }
router.post('/register', async function (req, res) {
  const { name, email, password, city } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required.' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'The password needs at least 8 characters.' });
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name: name, email: email, password: hash, city: city });
  user.password = undefined;

  res.status(201).json({ token: createToken(user), user: user });
});

// POST /api/auth/login  { email, password }
router.post('/login', async function (req, res) {
  const email = (req.body.email || '').toLowerCase().trim();
  const password = req.body.password || '';

  const user = await User.findOne({ email: email }).select('+password');

  // Same message for a wrong email or a wrong password, so nobody can find out which emails exist.
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Wrong email or password.' });
  }

  user.password = undefined;
  res.json({ token: createToken(user), user: user });
});

export default router;
