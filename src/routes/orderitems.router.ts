import { Router } from 'express';
import orderItemsController from '../controllers/orderitems.controller';
import { checkRole } from '../middlewares/checkRoleMiddleware';

const router = Router();

router.post('/', checkRole('USER', 'ADMIN'), orderItemsController.create);
router.get('/', checkRole('USER', 'ADMIN'), orderItemsController.getAll);
router.get('/:id', checkRole('USER', 'ADMIN'), orderItemsController.get);
router.put('/:id', checkRole('USER', 'ADMIN'), orderItemsController.update);
router.delete('/:id', checkRole('USER', 'ADMIN'), orderItemsController.delete);

export default router;