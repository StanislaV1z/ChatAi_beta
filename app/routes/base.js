import express from 'express';

const router = express.Router();

function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/base/login');
    }
}

router.get('/menu', function (req, res) {
    res.render('menu');
});

router.get('/chat', isAuthenticated, function (req, res, next) {
    res.render('chatRoom');
});

router.get('/', function (req, res) {
    res.render('menu');
});

router.get('/chats', isAuthenticated, function (req, res) {
    res.render('chats');
});

router.get('/test-session', (req, res) => {
    res.send('User: ' + req.session.userName);
});

export default router;