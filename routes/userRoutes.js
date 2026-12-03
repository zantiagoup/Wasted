import { Router } from 'express';
import bcrypt from 'bcryptjs';
import requireAuth from '../middleware/auth.js';
import User from '../models/User.js';
import Scan from '../models/Scan.js';

const router = Router();

// Every route here works on the logged-in user only.
router.use(requireAuth);

// GET /api/users/me
router.get('/me', async function (req, res) {
  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(404).json({ error: 'This account no longer exists.' });
  }
  res.json(user);
});

// PATCH /api/users/me  { name, email, city, password, currentPassword }
router.patch('/me', async function (req, res) {
  const user = await User.findById(req.userId).select('+password');
  if (!user) {
    return res.status(404).json({ error: 'This account no longer exists.' });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  if (req.body.city) user.city = req.body.city;

  // Changing the password asks for the current one first.
  if (req.body.password) {
    const isRight = await bcrypt.compare(req.body.currentPassword || '', user.password);
    if (!isRight) {
      return res.status(400).json({ error: 'Your current password is wrong.' });
    }
    if (req.body.password.length < 8) {
      return res.status(400).json({ error: 'The password needs at least 8 characters.' });
    }
    user.password = await bcrypt.hash(req.body.password, 10);
  }

  await user.save();
  user.password = undefined;
  res.json(user);
});

// DELETE /api/users/me  deletes the account and everything it scanned.
router.delete('/me', async function (req, res) {
  await Scan.deleteMany({ user: req.userId });
  await User.findByIdAndDelete(req.userId);
  res.status(204).end();
});

export default router;
