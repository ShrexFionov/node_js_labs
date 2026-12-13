import { Router } from 'express';
import userRouter from './user.router';
import reviewRouter from './review.router';
import orderRouter from './order.router';
import orderItemsRouter from './orderitems.router';
import productRouter from './product.router';
import categoryRouter from './category.router';

const router = Router();

router.use('/users', userRouter);
router.use('/reviews', reviewRouter);
router.use('/orders', orderRouter);
router.use('/order-items', orderItemsRouter);
router.use('/products', productRouter);
router.use('/categories', categoryRouter);

export default router;