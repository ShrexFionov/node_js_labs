import { Request, Response } from 'express';
import OrderItemsService from '../services/orderitems.service';

class OrderItemsController {
    async create(req: Request, res: Response) {
        try {
            const item = await OrderItemsService.create({
                quantity: req.body.quantity,
                orderId: req.body.orderId,
                productId: req.body.productId,
            });
            return res.status(201).json(item);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const items = await OrderItemsService.getAll();
            return res.status(200).json(items);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async get(req: Request<{ id: string }>, res: Response) {
        try {
            const item = await OrderItemsService.get(Number(req.params.id));
            return res.status(200).json(item);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async update(req: Request<{ id: string }>, res: Response) {
        try {
            const item = await OrderItemsService.update(
                Number(req.params.id),
                {
                    quantity: req.body.quantity,
                    orderId: req.body.orderId,
                    productId: req.body.productId,
                }
            );
            return res.status(200).json(item);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const message = await OrderItemsService.delete(Number(req.params.id));
            return res.status(200).json(message);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }
}

export default new OrderItemsController();