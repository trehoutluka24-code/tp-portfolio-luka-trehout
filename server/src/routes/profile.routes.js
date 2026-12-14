import {router} from 'express';
import {
    getProfile,
    updateProfile
} from '../controllers/profile.controller.js';

const router = router();

router.get('/', getProfile);
router.put('/:id', updateProfile);

export default router;