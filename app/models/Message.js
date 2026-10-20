var mongoose = require('mongoose');
    Schema = mongoose.Schema; 

var messageSchema = new Schema({
  ChanelID: { type: String},
  UserID: { type: String},
  UserName: { type: String},
  Message: { type: String},
  Type: { type: String, enum: ['human', 'AI']},
  Timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', messageSchema);