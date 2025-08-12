const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Medical Store System is Working!');
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});