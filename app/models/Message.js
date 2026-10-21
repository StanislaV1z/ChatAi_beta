var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var messeges = new Schema({
    chanelID: String,
    userID: String,
    userName: String,
    message: String,
    type: String,
    timeStamp: String
});

module.exports = mongoose.model('User', messeges);