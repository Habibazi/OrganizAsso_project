import express from 'express';
import { demoteUser, getAdminMessages, getPendingUsers, promoteUser, rejectUser, validateUser } from '../controllers/adminController.js';
import { protect, requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, requireAdmin);
router.get('/pending-users', getPendingUsers);
router.patch('/validate/:id', validateUser);
router.patch('/reject/:id', rejectUser);
router.patch('/promote/:id', promoteUser);
router.patch('/demote/:id', demoteUser);
router.get('/messages', getAdminMessages);

export default router;
