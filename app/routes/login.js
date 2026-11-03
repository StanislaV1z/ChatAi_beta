import express from 'express';
import { login, sendLogin } from '../controllers/users.js';

const router = express.Router();

router.get('/login', (req, res) => {
    res.render('login', {error: ''});
});
router.post('/login', login, sendLogin);

export default router;