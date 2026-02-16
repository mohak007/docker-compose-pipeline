const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3001;

mongoose.connect('mongodb://mongo:27017/mydb')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

app.get('/', (req, res) => {
  res.json({ message: 'Docker Compose App Running 🚀' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
