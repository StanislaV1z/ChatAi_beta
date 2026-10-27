import express from 'express';
import * as userController from '../controllers/users.js';

const router = express.Router();

router.get('/register', (req, res) => {
    res.render('register');
});

router.post('/users/register', userController.register);

export default router;