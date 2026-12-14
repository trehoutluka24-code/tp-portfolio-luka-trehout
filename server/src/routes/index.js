import {router} from 'express';
import messageRoutes from './message.routes.js';
import profileRoutes from './profile.routes.js';
import projectRoutes from './project.routes.js';
import experienceRoutes from './experience.routes.js';
import skillsRoutes from './skills.routes.js';

const router = router();

router.use('/message', messageRoutes);
router.use('/profile', profileRoutes);
router.use('/project', projectRoutes);
router.use('/experience', experienceRoutes);
router.use('/skills', skillsRoutes);

export default router;