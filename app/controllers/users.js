import User from '../models/User.js';

export const register = async (req, res) => {
    const user = new User({
        userName: req.body.userName,
        password: req.body.password
    });

    await user.save();

    res.send('Registrado')

};

export const login = async (req, res) => {
    const user = await User.findOne({
        userName: req.body.userName,
        password: req.body.password
    });

    if (user){
        res.send('Correcto');
    } else{
        res.send('Datos incorrectos');
    }
};