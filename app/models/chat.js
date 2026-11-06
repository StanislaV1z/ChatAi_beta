import mongoose from 'mongoose'

var Schema = mongoose.Schema;

var chatSchema = new Schema({
    chanelID: String,
    userID: String,
    nameChat: String,
    members: [String]
});

export default mongoose.model('chat', chatSchema);