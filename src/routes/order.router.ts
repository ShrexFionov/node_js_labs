import { Router } from 'express';
import orderController from '../controllers/order.controller';
import { checkRole } from '../middlewares/checkRoleMiddleware';

const router = Router();

router.post('/', checkRole('USER', 'ADMIN'), orderController.create);
router.get('/', checkRole('USER', 'ADMIN'), orderController.getAll);
router.get('/:id', checkRole('USER', 'ADMIN'), orderController.get);
router.put('/:id', checkRole('USER', 'ADMIN'), orderController.update);
router.put('/status/:id', checkRole('ADMIN'), orderController.updateStatus);
router.put('/amount/:id',checkRole('ADMIN'), orderController.updateAmount);
router.delete('/:id', checkRole('USER', 'ADMIN'), orderController.delete);

export default router;