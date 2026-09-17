import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

// Load environment configurations
dotenv.config();

const PORT = process.env.PORT || 5000;

// Initialize DB Connection (non-blocking fallback enabled)
connectDB();

// Start port listener
const server = app.listen(PORT, () => {
  console.log(`ToolBox Backend Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server...');
  server.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });
});
