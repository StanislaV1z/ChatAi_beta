import express from 'express';
import * as userController from '../controllers/users.js';

const router = express.Router();

router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/users/login', userController.login);

export default router;