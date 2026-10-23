var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var messageSchema = new Schema({
    chanelID: String,
    userID: String,
    userName: String,
    message: String,
    type: String,
    timeStamp: Date
});

module.exports = mongoose.model('messageSchema', messeges);