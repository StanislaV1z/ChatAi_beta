var mongoose = require('mongoose'),  
    Schema = mongoose.Schema;  

var userSchema = new Schema({  
    name: String,  
    age: String  
});  

module.exports = mongoose.model('User', userSchema);