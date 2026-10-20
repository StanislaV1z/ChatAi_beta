//data base mensajes
// models/user.js
var mongoose = require('mongoose'),
    Schema = mongoose.Schema;
var messageSchema = new Schema({
    chanelID: Number,
    userID: Number,
    userName: String,
    messaje: String,
    type: String,
    timestamp: Date
});
//Export the schema  
module.exports = mongoose.model('chatAI', messageSchema);