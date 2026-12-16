import { Router } from 'express';
import productController from '../controllers/product.controller';
import { checkRole } from '../middlewares/checkRoleMiddleware';

const router = Router();

router.post('/', checkRole('ADMIN'), productController.create);
router.get('/', productController.getAll);
router.get('/:id', productController.get);
router.put('/:id', checkRole('ADMIN'), productController.update);
router.put('/stock/:id', checkRole('ADMIN'), productController.updateStock);
router.delete('/:id', checkRole('ADMIN'), productController.delete);

export default router;