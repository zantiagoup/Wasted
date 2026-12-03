import { Router } from 'express';
import requireAuth from '../middleware/auth.js';
import Scan from '../models/Scan.js';
import { classifyWaste } from '../services/gemini-service.js';

const router = Router();

// Only logged-in users can scan, and each user only sees their own scans.
router.use(requireAuth);

// POST /api/scans  { image } or { text }
// Asks Gemini what the item is and saves the answer. The photo itself is never saved.
router.post('/', async function (req, res) {
  const image = req.body.image;
  const text = (req.body.text || '').trim();

  if (!image && !text) {
    return res.status(400).json({ error: 'Send a photo or a description.' });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ error: 'Falta key de Gemini' });
  }

  let result;
  try {
    result = await classifyWaste(image, text);
  } catch (error) {
    console.log('Scan failed: ' + error.message);
    return res.status(502).json({ error: 'We could not identify it. Try again in a minute.' });
  }

  const scan = await Scan.create({
    user: req.userId,
    name: result.name,
    category: result.category,
    confidence: result.confidence,
    description: result.description,
    steps: result.steps
  });
  res.status(201).json(scan);
});

// GET /api/scans  newest first
router.get('/', async function (req, res) {
  const scans = await Scan.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(scans);
});

// GET /api/scans/:id
router.get('/:id', async function (req, res) {
  const scan = await Scan.findOne({ _id: req.params.id, user: req.userId });
  if (!scan) {
    return res.status(404).json({ error: 'We could not find that item.' });
  }
  res.json(scan);
});

// PATCH /api/scans/:id  { category }  when the user corrects Gemini.
router.patch('/:id', async function (req, res) {
  const scan = await Scan.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { category: req.body.category, corrected: true },
    { returnDocument: 'after', runValidators: true }
  );
  if (!scan) {
    return res.status(404).json({ error: 'We could not find that item.' });
  }
  res.json(scan);
});

// DELETE /api/scans/:id
router.delete('/:id', async function (req, res) {
  const scan = await Scan.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!scan) {
    return res.status(404).json({ error: 'We could not find that item.' });
  }
  res.status(204).end();
});

// DELETE /api/scans  wipes the whole history of this user.
router.delete('/', async function (req, res) {
  await Scan.deleteMany({ user: req.userId });
  res.status(204).end();
});

export default router;
