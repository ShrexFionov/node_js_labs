import { Router } from 'express';
import orderItemsController from '../controllers/orderitems.controller';

const router = Router();

router.post('/', orderItemsController.create);
router.get('/', orderItemsController.getAll);
router.get('/:id', orderItemsController.get);
router.put('/:id', orderItemsController.update);
router.delete('/:id', orderItemsController.delete);

export default router;