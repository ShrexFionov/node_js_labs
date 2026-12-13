import { Request, Response } from 'express';
import CategoryService from '../services/category.service';

class CategoryController {
    async create(req: Request, res: Response) {
        try {
            const category = await CategoryService.create(
                req.body.name,
                req.body.description
            );
            return res.status(201).json(category);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const categories = await CategoryService.getAll();
            return res.status(200).json(categories);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async get(req: Request<{ id: string }>, res: Response) {
        try {
            const category = await CategoryService.get(Number(req.params.id));
            return res.status(200).json(category);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async update(req: Request<{ id: string }>, res: Response) {
        try {
            const category = await CategoryService.update(
                Number(req.params.id),
                {
                    name: req.body.name,
                    description: req.body.description,
                }
            );
            return res.status(200).json(category);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const message = await CategoryService.delete(Number(req.params.id));
            return res.status(200).json(message);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }
}

export default new CategoryController();