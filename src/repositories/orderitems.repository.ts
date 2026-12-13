import { OrderItems } from '../models';

 
class OrderItemsRepository {
    async findById(id: number) {
        return OrderItems.findOne({ where: { id } });
    }

    async getAll() {
        return OrderItems.findAll()
    }

    async create(data: {
        price_at_a_time: number;
        quantity: number;
        orderId: number;
        productId: number;
    }) {
        return OrderItems.create(data);
    }

    async update(id: number, data: Partial<{
        price_at_a_time: number;
        quantity: number;
        orderId: number;
        productId: number;
    }>) {
        return OrderItems.update(data, {where: {id}});
    }

    async delete(id: number){
        return OrderItems.destroy({where: {id}});
    }
}

export default new OrderItemsRepository();