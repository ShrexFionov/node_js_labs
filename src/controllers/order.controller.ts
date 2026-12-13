import { Request, Response } from 'express';
import OrderService from '../services/order.service';

class OrderController {
    async create(req: Request, res: Response) {
        try {
            const order = await OrderService.create(
                new Date(req.body.date),
                req.body.amount,
                req.body.status,
                req.body.userId
            );
            return res.status(201).json(order);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const orders = await OrderService.getAll();
            return res.status(200).json(orders);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async get(req: Request<{ id: string }>, res: Response) {
        try {
            const order = await OrderService.get(Number(req.params.id));
            return res.status(200).json(order);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async update(req: Request<{ id: string }>, res: Response) {
        try {
            const order = await OrderService.update(
                Number(req.params.id),
                new Date(req.body.date)
            );
            return res.status(200).json(order);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async updateStatus(req: Request<{ id: string }>, res: Response) {
        try {
            const order = await OrderService.updateStatus(
                Number(req.params.id),
                req.body.status
            );
            return res.status(200).json(order);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async updateAmount(req: Request<{ id: string }>, res: Response) {
        try {
            const order = await OrderService.updateAmount(
                Number(req.params.id),
                req.body.amount
            );
            return res.status(200).json(order);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const message = await OrderService.delete(Number(req.params.id));
            return res.status(200).json(message);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }
}

export default new OrderController();