import mongoose from 'mongoose';
import { seedAdmin } from '../services/adminSeeder.js';

export const connectDB = async () => {
  let rawUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/toolbox';
  if (rawUri.includes('localhost')) {
    rawUri = rawUri.replace('localhost', '127.0.0.1');
  }
  const mongoUri = rawUri;
  
  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000 // Keep a short timeout so server doesn't hang indefinitely
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    // Seed administrator on startup
    await seedAdmin();
  } catch (error) {
    console.warn(`MongoDB Connection Warning: Could not connect to database at ${mongoUri}.`);
    console.warn('The application will continue to function using local registries.');
  }
};
