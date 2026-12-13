import { Request, Response } from 'express';
import ProductService from '../services/product.service';

class ProductController {
    async create(req: Request, res: Response) {
        try {
            const product = await ProductService.create({
                name: req.body.name,
                image: req.body.image,
                description: req.body.description,
                price: req.body.price,
                stock_quantity: req.body.stock_quantity,
                categoryId: req.body.categoryId ?? null,
            });
            return res.status(201).json(product);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    async getAll(req: Request, res: Response) {
        try {
            const products = await ProductService.getAll();
            return res.status(200).json(products);
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async get(req: Request<{ id: string }>, res: Response) {
        try {
            const product = await ProductService.get(Number(req.params.id));
            return res.status(200).json(product);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async update(req: Request<{ id: string }>, res: Response) {
        try {
            const product = await ProductService.update(
                Number(req.params.id),
                {
                    name: req.body.name,
                    image: req.body.image,
                    description: req.body.description,
                    price: req.body.price,
                    categoryId: req.body.categoryId,
                }
            );
            return res.status(200).json(product);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async updateStock(req: Request<{ id: string }>, res: Response) {
        try {
            const product = await ProductService.updateStock(
                Number(req.params.id),
                req.body.stock_quantity
            );
            return res.status(200).json(product);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }

    async delete(req: Request<{ id: string }>, res: Response) {
        try {
            const message = await ProductService.delete(Number(req.params.id));
            return res.status(200).json(message);
        } catch (error: any) {
            return res.status(404).json({ message: error.message });
        }
    }
}

export default new ProductController();