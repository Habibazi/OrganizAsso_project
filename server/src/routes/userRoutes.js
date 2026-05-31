import express from 'express';
import { getMe, getUserById, getUsers, updateUser } from '../controllers/userController.js';
import { protect, requireValidated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/me', protect, getMe);
router.get('/', protect, requireValidated, getUsers);
router.get('/:id', protect, getUserById);
router.patch('/:id', protect, updateUser);

export default router;
