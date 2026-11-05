import chat from "../models/chat.js"

export const getAllRooms = async(req, res) => {

    //obtener la ID del usuario
    const IdUserActive = req.params.userID;

    //econtar todos los chats del usuario chat del usuario
    const userChats = await chat.find({ userID: IdUserActive });
    res.json(userChats);
}

export const createRoom = async(req, res) => {

    const newRoom = new chat({
        chanelID: req.body.chanelID,
        userID: req.body.userID,
        nameChat: req.body.nameChat
    });
    await newRoom.save();
    res.json(newRoom);
}