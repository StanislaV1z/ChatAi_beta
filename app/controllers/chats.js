import chat from "../models/chat.js";

export const getAllRooms = async(req, res, next) => {
    const rooms = await chat.find({members: req.session.userId });
    res.json(rooms);  
};

export const createRoom = async(req, res, next) => {
    const { chanelID, nameChat } = req.body;

    const newRoom = new chat({
        chanelID: req.body.chanelID,
        userID: req.session.userId,
        nameChat: req.body.nameChat,
        members: [req.session.userId]
    });

    await newRoom.save();
    res.json(newRoom);
};

export const joinRoom = async (req, res) => {
    const room = await chat.findOne({ chanelID: req.body.chanelID });

    if (!room) {
        return res.json({ error: "No existe ninguna sala con ese código" });
    }

    await chat.updateOne(
        { chanelID: req.body.chanelID },
        { $addToSet: { members: req.session.userId } }
    );

    res.json({ message: "Te has unido a la sala" });
};