import {Router} from 'express';
import { verifyToken } from '../middlewares/auth.middleware.js';
import {
    getProfile,
    updateProfile
} from '../controllers/profile.controller.js';

const router = Router();

router.get('/', getProfile);
router.put('/:id', verifyToken, updateProfile);

export default router;