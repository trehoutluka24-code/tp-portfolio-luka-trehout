import {Router} from 'express';
import { verifyToken } from '../middlewares/auth.middleware.js';
import {
    getAllExperiences,
    getExperienceById,
    createExperience,
    updateExperience,
    deleteExperience
} from '../controllers/experience.controller.js';

const router = Router();

router.get('/', getAllExperiences);
router.get('/:id', getExperienceById);
router.post('/', verifyToken, createExperience);
router.put('/:id', verifyToken, updateExperience);
router.delete('/:id', verifyToken, deleteExperience);




export default router;