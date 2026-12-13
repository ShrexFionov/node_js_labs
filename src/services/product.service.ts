import ProductRepository from '../repositories/product.repository';
import CategoryRepository from '../repositories/category.repository';

class ProductService {
    async create(data: {
        name: string;
        image: string;
        description: string;
        price: number;
        stock_quantity: number;
        categoryId: number | null;
    }) {
        if (data.categoryId !== null) {
            const category = await CategoryRepository.findById(data.categoryId);
            if (!category) {
                throw new Error('Указанная категория не найдена');
            }
        }
        return ProductRepository.create(data);
    }

    async getAll() {
        return ProductRepository.getAll();
    }

    async get(id: number) {
        const product = await ProductRepository.findById(id);
        if (!product) {
            throw new Error(`Продукт с id ${id} не найден`);
        }
        return product;
    }

    async update(id: number, data: {
        name?: string;
        image?: string;
        description?: string;
        price?: number;
        categoryId?: number | null;
    }) {
        const product = await ProductRepository.findById(id);
        if (!product) {
            throw new Error(`Продукт с id ${id} не найден`);
        }

        if (data.categoryId !== undefined && data.categoryId !== null) {
            const category = await CategoryRepository.findById(data.categoryId);
            if (!category) {
                throw new Error('Указанная категория не найдена');
            }
        }

        await ProductRepository.update(id, data);
        return ProductRepository.findById(id);
    }

    async updateStock(id: number, stock_quantity: number) {
        const product = await ProductRepository.findById(id);
        if (!product) {
            throw new Error(`Продукт с id ${id} не найден`);
        }
        return ProductRepository.updateStock(id, stock_quantity);
    }

    async delete(id: number) {
        const product = await ProductRepository.findById(id);
        if (!product) {
            throw new Error(`Продукт с id ${id} не найден`);
        }
        await ProductRepository.delete(id);
        return `Продукт с id ${id} успешно удалён`;
    }
}

export default new ProductService();