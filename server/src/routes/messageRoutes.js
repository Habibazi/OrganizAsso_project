import express from 'express';
import { createMessage, deleteMessage, getMessageById, getMessages, replyToMessage, searchMessages, updateMessage } from '../controllers/messageController.js';
import { protect, requireValidated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, requireValidated);
router.get('/search', searchMessages);
router.get('/', getMessages);
router.get('/:id', getMessageById);
router.post('/', createMessage);
router.post('/:id/replies', replyToMessage);
router.patch('/:id', updateMessage);
router.delete('/:id', deleteMessage);

export default router;
