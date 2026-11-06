import Message from "../models/Message.js";

export const getAllMessages = async(req, res) => {
    const messages = await Message.find({ chanelID: req.params.id });
    res.json(messages);
};

export const createMessage = async(req, res) => {
        const newMessage = new Message({
            chanelID: req.params.id,
            userID: req.session.userId,
            userName: req.session.userName,
            message: req.body.message,
            type: req.body.type,
            timeStamp: new Date()
        });
        await newMessage.save();
        res.json(newMessage);
};

export const saveMessage = async (message, chanelID, userID, userName) => {
        const save = new Message({
            chanelID,
            userID,
            userName,
            message,
        });
        await save.save();
        return save;
};