import express from 'express';

const router = express.Router();

router.get('/login', function (req, res) {
    res.render('login');
});

router.get('/register', function (req, res) {
    res.render('register');
});

router.get('/menu', function (req, res) {
    res.render('menu');
});

router.get('/chat', function (req, res) {
    res.render('chatRoom');
});

router.get('/', function (req, res) {
    res.render('menu');
});

export default router;

