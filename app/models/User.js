var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var userSchema = new Schema({
    userName: String,
    userdId: String,
    password: String
});
module.exports = mongoose.model('User', userSchema);