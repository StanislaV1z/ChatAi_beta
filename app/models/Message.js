const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  ChanelID: { type: String, required: true },
  UserID: { type: String, required: true },
  UserName: { type: String, required: true },
  Message: { type: String, required: true },
  Type: { type: String, enum: ['human', 'AI'], required: true },
  Timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', messageSchema);