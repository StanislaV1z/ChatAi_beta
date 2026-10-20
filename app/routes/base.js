import express from 'express';
import { list } from '../controllers/base.js';

const router = express.Router();

router.get('/', function(req, res) {
    res.render('index');
});

router.get('/login', function(req, res) {
    res.render('login');
});

router.get('/register', function(req, res) {
    res.render('register');
});

router.get('/menu', function(req, res) {
    res.render('menu');
});

router.get('/chat', function(req, res) {
    res.render('chatRoom');
});

router.get('/list', list);

export default router;