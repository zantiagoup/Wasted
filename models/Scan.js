import mongoose from 'mongoose';

export const CATEGORIES = ['PET', 'Glass', 'Aluminium', 'Cardboard', 'Paper', 'Organic', 'Electronics', 'Hazardous', 'Unknown'];

// One document per classified item. The photo is never saved, only what Gemini said about it.
const scanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { type: String, enum: CATEGORIES, required: true },
  confidence: { type: Number, min: 0, max: 100 },
  description: String,
  steps: [String],
  corrected: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Scan', scanSchema);
