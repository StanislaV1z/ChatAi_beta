import User from '../models/User.js';

export const createUser = (req, res, next)=>{  
    const { userName, password } = req.body;
    req.user = new User({ userName, password });
    req.user.userId = req.user._id.toString();
    return next();
};

export const existsUser = async (req, res, next) => {
    const exists = await User.findOne({ userName: req.user.userName });
    if (exists) {
        return res.render('register', {
            error: 'El usuario ya existe'
        });
    }
    return next();
};

// save in db
export const saveUser = async (req, res, next) => {
    await req.user.save();
    return next();
};

export const sendRegister = (req, res) => {
    return res.redirect('/base/login');
};



export const login = async (req, res, next) => {
    const { userName, password } = req.body;

    if (!userName || !password) {
        return res.render('login', {
            error: 'Rellena todos los campos'
        });
    }

    const user = await User.findOne({ userName, password });

    if (!user) {
        return res.render('login', {
            error: 'Usuario o contraseña incorrectos'
        });
    }

    req.user = user;
    return next();
};

// create session
export const sendLogin = (req, res) => {
    req.session.userId = req.user._id.toString();
    req.session.userName = req.user.userName;
    return res.redirect('/base/menu');
};