import {Router} from 'express';
import { verifyToken } from '../middlewares/auth.middleware.js';
import {
    getAllMessages,
    getMessageById,
    createMessage,
    deleteMessage,
    markAsRead
} from '../controllers/message.controller.js';

const router = Router();

router.get('/', verifyToken, getAllMessages);
router.get('/:id', verifyToken, getMessageById);
router.post('/', createMessage);
router.delete('/:id', verifyToken, deleteMessage);
router.patch('/:id/read', verifyToken, markAsRead);


export default router;