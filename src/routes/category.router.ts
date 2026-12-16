import { Router } from 'express';
import categoryController from '../controllers/category.controller';
import { checkRole } from '../middlewares/checkRoleMiddleware';

const router = Router();

router.post('/',checkRole('ADMIN'), categoryController.create);
router.get('/', categoryController.getAll);
router.get('/:id', categoryController.get);
router.put('/:id',checkRole('ADMIN'), categoryController.update);
router.delete('/:id',checkRole('ADMIN'), categoryController.delete);

export default router;