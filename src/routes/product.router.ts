import { Router } from 'express';
import productController from '../controllers/product.controller';

const router = Router();

router.post('/', productController.create);
router.get('/', productController.getAll);
router.get('/:id', productController.get);
router.put('/:id', productController.update);
router.put('/stock/:id', productController.updateStock);
router.delete('/:id', productController.delete);

export default router;