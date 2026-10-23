import mongoose from 'mongoose';

var Schema = mongoose.Schema;

var messageSchema = new Schema({
    chanelID: String,
    userID: String,
    userName: String,
    message: String,
    type: String,
    timeStamp: Date
});

export default mongoose.model('messageSchema', messageSchema);