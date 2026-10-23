import express from 'express';
import * as userController from '../controllers/users.js';

const router = express.Router();

router.post('/register', userController.register);
    res.redirect('/menu');

export default router;