const express = require('express');
const data = require('./MOCK_DATA.json');

const app = express();

// Routes
app.get('/users', (req, res) => {
  res.json(data);
});

app.get('/', (req, res) => {
  res.json('Welcome to User');
});

// Export as Vercel handler
module.exports = app;
