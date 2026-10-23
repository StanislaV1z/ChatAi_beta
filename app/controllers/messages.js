import { getMessageModel } from '../models/Message.js';

export const getAllMessages = async (req, res) => {
    const Message = getMessageModel(req.params.id);
    const messages = await Message.find();

    res.json(messages);
};

export const createMessage = async (req, res) => {
    const Message = getMessageModel(req.params.id);

    const newMessage = new Message({
        chanelID: req.params.id,
        userID: req.body.userID,
        userName: req.body.userName,
        message: req.body.message,
        type: req.body.type,
        timestamp: new Date()
    });
    await newMessage.save();

    res.json(newMessage);
};