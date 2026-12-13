import { Request, Response } from 'express';
import ReviewService from '../services/review.service';

class ReviewController {
    async create(req: Request, res: Response) {
        try {
            const review = await ReviewService.create(
                req.body.text,
                req.body.userId,
                req.body.productId
            );
            return res.status(201).json(review);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const reviews = await ReviewService.getAll();
            return res.status(200).json(reviews);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async get(req: Request<{ id: string }>, res: Response) {
        try {
            const review = await ReviewService.get(Number(req.params.id));
            return res.status(200).json(review);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async update(req: Request<{ id: string }>, res: Response) {
        try {
            const review = await ReviewService.update(Number(req.params.id),req.body.text);
            return res.status(200).json(review);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const message = await ReviewService.delete(Number(req.params.id));
            return res.status(200).json(message);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }
}

export default new ReviewController();