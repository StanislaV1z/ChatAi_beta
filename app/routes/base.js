import express from 'express';

const router = express.Router();

router.get('/menu', function (req, res) {
    res.render('menu');
});

router.get('/chat', function (req, res) {
    res.render('chatRoom');
});

router.get('/', function (req, res) {
    res.render('menu');
});

router.get('/test-session', (req, res) => {
    res.send('User: ' + req.session.userName);
});

export default router;

