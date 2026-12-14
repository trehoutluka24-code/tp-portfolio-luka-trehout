import {router} from 'express';
import {
    getAllMessages,
    getMessageById,
    createMessage,
    deleteMessage,
    markAsRead
} from '../controllers/message.controller.js';

const router = router();

router.get('/', getAllMessages);
router.get('/:id', getMessageById);
router.post('/', createMessage);
router.delete('/:id', deleteMessage);
router.patch('/:id/read', markAsRead);


export default router;