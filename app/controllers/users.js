const User = require('../models/User.js');


export const register = async (req, res) => {

    try {
        const { userName, password } = req.body;
        
        const exists = await User.findOne({ userName });
        if (exists) {
            return res.json({ error: 'El usuario ya existe' });
        }
        
        const save = new User({ userName, password });
        save.userId = save._id.toString();
        await save.save();
        res.json({ userName: save.userName });
    } catch (error) {
        console.error('Error saving user: ${error}');
    }
};

export const login = async (req, res) => {
    try {
        const { userName, password } = req.body;
        
        const user = await User.findOne({ userName, password });
        if (!user) {
            return res.json({ error: 'Usuario o contraseña incorrectos' });
        }
        res.json({ userName: user.userName, userId: user.userId });
    } catch (error) {
        console.error('Error login: ${error}');
    }
};

module.exports ={

}