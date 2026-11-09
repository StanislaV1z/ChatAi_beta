import User from '../models/User.js';
import bcrypt from 'bcrypt';

export const createUser = async (req, res, next) => {  
    const { userName, password } = req.body;
    if (!userName || !password) {
        return res.json({ error: 'Rellena todos los campos' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    req.user = new User({ userName, password: hashedPassword });
    req.user.userId = req.user._id.toString();
    return next();
};


export const existsUser = async (req, res, next) => {
    try {
        const exists = await User.findOne({ userName: req.user.userName });
        if (exists) {
            return res.json({ error: `El usuario #${req.user.userName} ya existe` });
        }
        return next();
    } catch (error) {
        return res.json({ error: 'Error al verificar el usuario' });
    }
};

// save in db
export const saveUser = async (req, res, next) => {
    try {
        await req.user.save();
        return next();
    } catch (error) {
        return res.json({ error: 'Error al guardar el usuario en la base de datos' });
    }
};

export const sendRegister = (req, res) => {
    return res.json({ message: 'Usuario registrado con éxito' });
};




export const login = async (req, res, next) => {
    const { userName, password } = req.body;

    if (!userName || !password) {
        return res.json({ error: 'Rellena todos los campos' });
    }

    const user = await User.findOne({ userName });

    if (!user) {
        return res.json({error: 'Usuario o contraseña incorrectos'});
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
        return res.json({ error: 'Usuario o contraseña incorrectos' });
    }
    
    req.user = user;
    return next();
};

// create session
export const sendLogin = (req, res) => {
    req.session.userId = req.user._id.toString();
    req.session.userName = req.user.userName;
    return res.json({ message: 'Usuario login con éxito' });
};

// logout
export const logout = (req, res) => {
    req.session.destroy(function () {
        res.redirect('/base/login');
    });
};