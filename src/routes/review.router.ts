import { Router } from 'express';
import reviewController from '../controllers/review.controller';

const router = Router();

router.post('/', reviewController.create);
router.get('/', reviewController.getAll);
router.get('/:id', reviewController.get);
router.put('/:id', reviewController.update);
router.delete('/:id', reviewController.delete);

export default router;