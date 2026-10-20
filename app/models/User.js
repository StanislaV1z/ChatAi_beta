var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var userSchema = new Schema({
    userID: String,
    userName: String,
    password: String
});

module.exports = mongoose.model('User', userSchema);