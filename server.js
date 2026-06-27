require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// MongoDB connect karo
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));

// Home route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 TechZone Backend chal raha hai!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth (signup, login, me, profile)',
      products: '/api/products (get, add, update, delete)',
      orders: '/api/orders (place, my orders, all orders)'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route nahi mila: ' + req.originalUrl });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server error: ' + err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 TechZone Server chal raha hai: http://localhost:${PORT}`);
  console.log(`📋 API Docs: http://localhost:${PORT}/\n`);
});
