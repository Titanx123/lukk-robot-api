const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const robotRoutes = require('./routes/robotRoutes');
const app = express();

app.use(express.json());
app.use('/api/robots', robotRoutes);

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/lukk');
app.listen(3000, () => console.log('LUKK API on port 3000'));
