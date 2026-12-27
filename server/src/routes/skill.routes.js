import { verifyToken } from '../middlewares/auth.middleware.js';
import { Router } from 'express';
import {
    getAllSkills,
    getSkillById,
    createSkill,
    updateSkill,
    deleteSkill
} from '../controllers/skill.controller.js';

const router = Router();

router.get('/', getAllSkills);
router.get('/:id', getSkillById);
router.post('/', verifyToken, createSkill);
router.put('/:id', verifyToken, updateSkill);
router.delete('/:id', verifyToken, deleteSkill);


export default router;