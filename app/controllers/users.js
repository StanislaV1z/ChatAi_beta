const User = require('../models/User.js');

const createUser = (req, res, next)=>{  
    const { userName, password } = req.body;
    req.user = new User({ userName, password });
    req.user.userId = req.user._id.toString();
    next();
};

const existsUser = async (req, res, next) => {
    const exists = await User.findOne({ userName: req.user.userName });
    if (exists) {
        return res.json({ error: 'El usuario ya existe' });
    }
    next();
};

// save in db
const saveUser = async (req, res, next) => {
    await req.user.save();
    req.session.userId = req.user.userId;
    req.session.userName = req.user.userName;
    next();
};

const sendRegister = (req, res) => {
    return res.json({ 
        message: 'Usuario registrado con éxito',
        userName: req.user.userName, 
        userId: req.user.userId 
    });
};



const login = async (req, res, next) => {
    const { userName, password } = req.body;

    const user = await User.findOne({ userName, password });
    if (!user) {
        return res.json({ error: 'Usuario o contraseña incorrectos' });
    }
    req.user = user;
    next();
};

// create session
const sendLogin = (req, res) => {
    req.session.userId = req.user._id.toString();
    req.session.userName = req.user.userName;

    return res.json({ 
        message: 'Login exitoso',
        userName: req.user.userName, 
        userId: req.user.userId 
    });
};

module.exports = {
    // register
    createUser,
    existsUser,
    saveUser,
    sendRegister,
    // login
    login,
    sendLogin
}