require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

/**
 * ✅ Allow all localhost ports (5173, 5174, etc.)
 * ❌ Block unknown external origins
 */
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (origin.startsWith('http://localhost')) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    }
  })
);

app.use(express.json());

app.use('/auth', require('./routes/auth.routes'));
app.use('/dashboard', require('./routes/Dashboard.routes'));

module.exports = app;
