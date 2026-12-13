import { Router } from 'express';
import orderController from '../controllers/order.controller';

const router = Router();

router.post('/', orderController.create);
router.get('/', orderController.getAll);
router.get('/:id', orderController.get);
router.put('/:id', orderController.update);
router.put('/status/:id', orderController.updateStatus);
router.put('/amount/:id', orderController.updateAmount);
router.delete('/:id', orderController.delete);

export default router;