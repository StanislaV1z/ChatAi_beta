import Message from "../models/Message.js";

export const getAllMessages = async(req, res) => {
    const messages = await Message.find({ chanelID: req.params.id });
    res.json(messages);
};

export const createMessage = async(req, res) => {
    try {
        const newMessage = new Message({
            chanelID: req.params.id,
            userID: req.body.userID,
            userName: req.body.userName,
            message: req.body.message,
            type: req.body.type,
            timeStamp: new Date()
        });
        await newMessage.save();
        res.json(newMessage);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};