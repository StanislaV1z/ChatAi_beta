import express from 'express';
import { requireLogin } from '../controllers/users.js';

const router = express.Router();

router.get('/menu', function (req, res) {
    res.render('menu');
});

router.get('/', function (req, res) {
    res.render('menu');
});

router.get('/chat', requireLogin, function (req, res) {
    res.render('chatRoom');
});

export default router;