const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  type: String, // 'status', 'error'
  message: String,
  battery: Number,
  location: String,
  mode: String
});

const robotSchema = new mongoose.Schema({
  robotId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['vision', 'arm', 'mobile'], required: true },
  status: {
    battery: { type: Number, min: 0, max: 100 },
    location: String,
    mode: { type: String, enum: ['idle', 'charging', 'active', 'error'], default: 'idle' },
    error: String
  },
  logs: [logSchema]
});

module.exports = mongoose.model('Robot', robotSchema);
