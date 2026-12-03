import jwt from 'jsonwebtoken';

// Protects a route: the request must carry "Authorization: Bearer <token>" with a valid token.
// If it does, req.userId holds the id of the logged-in user.
export default function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = data.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Please log in again.' });
  }
}
