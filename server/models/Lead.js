import mongoose from 'mongoose';

const LeadSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email address is required.'],
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address.']
  },
  calculatorSlug: {
    type: String,
    required: [true, 'Calculator slug is required.'],
    trim: true
  },
  calculationResult: {
    type: mongoose.Schema.Types.Mixed,
    required: [true, 'Calculation result is required.']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create index on email and calculatorSlug for reporting and performance lookup
LeadSchema.index({ email: 1 });
LeadSchema.index({ createdAt: -1 });

export default mongoose.model('Lead', LeadSchema);
