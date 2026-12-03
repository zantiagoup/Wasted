import mongoose from 'mongoose';

// One document per account. The password is saved as a bcrypt hash, never as plain text,
// and "select: false" keeps it out of every query unless we ask for it on purpose.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  city: { type: String, enum: ['gdl', 'zap'], default: 'gdl' }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
