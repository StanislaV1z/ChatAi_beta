import express from 'express';
import { requireLogin } from '../controllers/users.js';

const router = express.Router();

router.get('/menu', requireLogin, function (req, res) {
    res.render('menu');
});

router.get('/chat', requireLogin, function (req, res) {
    res.render('chatRoom');
});

router.get('/', requireLogin, function (req, res) {
    res.render('menu');
});

export default router;