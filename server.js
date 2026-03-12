const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const path    = require('path');

dotenv.config();
const connectDB = require('./config/db');
connectDB();

const app = express();

// ── Middleware ───────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3000', 'http://localhost:5000', '*'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the frontend/index.html as a static site
app.use(express.static(path.join(__dirname, '../frontend')));

// ── API Routes ───────────────────────────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/tours',    require('./routes/tours'));
app.use('/api/bookings', require('./routes/bookings'));

// Health check
app.get('/api', (req, res) => res.json({ success: true, message: '🪺 WanderNest API is running!' }));

// Fallback: serve frontend for non-API routes
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
  }
});

// ── Error Handler ─────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// ── Start ─────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 WanderNest server running  → http://localhost:${PORT}`);
  console.log(`🌐 Open frontend              → http://localhost:${PORT}/index.html`);
  console.log(`🔌 API base                   → http://localhost:${PORT}/api\n`);
});
