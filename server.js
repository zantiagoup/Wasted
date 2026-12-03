import express from 'express';
import mongoose from 'mongoose';
import path from 'node:path';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import scanRoutes from './routes/scanRoutes.js';
import pointsRoutes from './routes/pointsRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Photos travel as base64 text, which is bigger than Express's default limit of 100kb.
app.use(express.json({ limit: '5mb' }));

// Our REST API.
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/scans', scanRoutes);
app.use('/api', pointsRoutes);

// Any other /api address does not exist.
app.use('/api', function (req, res) {
  res.status(404).json({ error: 'This API route does not exist.' });
});

// The React app, built by "npm run build" into client/dist.
// Every other address gets index.html, and React Router shows the right screen.
app.use(express.static('client/dist'));
app.get('/{*any}', function (req, res) {
  res.sendFile(path.resolve('client/dist/index.html'));
});

// Express sends every error thrown in a route here, so the server never crashes
// and the app always gets a JSON message it can show.
app.use(function (error, req, res, next) {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: 'Some of the data is not valid.' });
  }
  if (error.name === 'CastError') {
    return res.status(404).json({ error: 'We could not find that item.' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'That email already has an account.' });
  }
  console.log(error);
  res.status(500).json({ error: 'Something went wrong on our side.' });
});

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.log('Missing MONGODB_URI or JWT_SECRET. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(function () {
    app.listen(PORT, function () {
      console.log(`Server running at http://localhost:${PORT}`);
      if (!process.env.GEMINI_API_KEY) {
        console.log('Falta key de Gemini (GEMINI_API_KEY).');
      }
    });
  })
  .catch(function (error) {
    console.log('Could not connect to MongoDB: ' + error.message);
    process.exit(1);
  });
