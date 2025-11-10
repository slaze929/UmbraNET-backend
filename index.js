// UmbraNET Backend
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration - allow Vercel frontend
const corsOptions = {
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'UmbraNET Backend API',
    version: '0.0.1'
  });
});

// API routes will be added here

app.listen(PORT, () => {
  console.log(`UmbraNET Backend running on port ${PORT}`);
  console.log(`CORS enabled for: ${process.env.FRONTEND_URL || 'all origins'}`);
});
