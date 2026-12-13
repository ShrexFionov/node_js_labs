import { Product } from '../models';

 
class ProductRepository {
    async findById(id: number) {
        return Product.findOne({ where: { id } });
    }

    async getAll() {
        return Product.findAll()
    }

    async create(data: {
        name: string;
        image: string;
        description: string;
        price: number;
        stock_quantity: number;
        categoryId: number | null;
    }) {
        return Product.create(data);
    }

    async update(id: number, data: Partial<{
        name: string;
        image: string;
        description: string;
        price: number;
        categoryId: number | null;
    }>) {
        return Product.update(data, {where: {id}});
    }

    async updateStock(id: number, stock_quantity: number) {
        const product = await this.findById(id);
        if (product) {
            product.stock_quantity = stock_quantity;
            await product.save();
        }
        return product;
    }

    async delete(id: number){
        return Product.destroy({where: {id}});
    }
}

export default new ProductRepository();