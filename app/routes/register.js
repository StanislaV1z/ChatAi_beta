import express from 'express';
import * as userController from '../controllers/users.js';

const router = express.Router();

router.post('/register', userController.register);

router.get('menu', (req, res) => {
    res.render('/menu');
});

export default router;