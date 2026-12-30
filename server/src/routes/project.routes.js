import {Router} from 'express';
import { verifyToken } from '../middlewares/auth.middleware.js';
import { uploadSingleFileMiddleware } from '../middlewares/upload.middleware.js';
import {
    getAllProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
    uploadProjectImage
} from '../controllers/project.controller.js';

const router = Router();

router.get('/', getAllProjects);
router.get('/:id', getProjectById);
router.post('/', verifyToken, createProject);
router.put('/:id', verifyToken, updateProject);
router.delete('/:id', verifyToken, deleteProject);
router.post('/:id/upload', verifyToken, uploadSingleFileMiddleware, uploadProjectImage);

export default router;
