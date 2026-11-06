import express from 'express';
import * as userController from '../controllers/chats.js';

const router = express.Router();

router.get('/', userController.getAllRooms);

router.post('/', userController.createRoom);

router.post('/join', userController.joinRoom);

export default router;