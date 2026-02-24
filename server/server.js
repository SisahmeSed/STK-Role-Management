const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const roleRoutes = require('./routes/roleRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/roles', roleRoutes);

app.get('/', (req, res) => res.json({ message: 'Sparkle API running' }));

const PORT = 5000;
const MONGO_URI = 'mongodb://localhost:27017/sparkle_db';
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));