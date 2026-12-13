import { Router } from 'express';
import categoryController from '../controllers/category.controller';

const router = Router();

router.post('/', categoryController.create);
router.get('/', categoryController.getAll);
router.get('/:id', categoryController.get);
router.put('/:id', categoryController.update);
router.delete('/:id', categoryController.delete);

export default router;