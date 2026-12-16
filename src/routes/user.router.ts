import { Router } from 'express';
import userController from '../controllers/user.controller';
import { checkRole } from '../middlewares/checkRoleMiddleware';

const router = Router();

router.post('/registration', userController.registration);
router.post('/login', userController.login);
router.get('/activate/:link', userController.activate);
router.post('/forgot-password', userController.forgotPassword);
router.post('/reset-password/:token', userController.resetPassword);
router.get('/check', checkRole('USER'), userController.check);

export default router;
