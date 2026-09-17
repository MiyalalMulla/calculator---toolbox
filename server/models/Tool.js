import mongoose from 'mongoose';

const toolSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    index: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  affiliateProductLink: {
    type: String,
    default: ''
  },
  affiliateProductName: {
    type: String,
    default: ''
  },
  customSeoTitle: {
    type: String,
    default: ''
  },
  customSeoDescription: {
    type: String,
    default: ''
  },
  totalClicks: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model('Tool', toolSchema);
