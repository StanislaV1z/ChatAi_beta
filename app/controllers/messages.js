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
        res.json({ ok: false, error: error.message });
    }
};

export const saveMessage = async (message, chanelID, userID, userName) => {
    try{
        const save = new Message({
            chanelID,
            userID,
            userName,
            message,
        });
        await save.save();
        return save;
    } catch (error){
        throw error;
    }
};