import { Order } from '../models';

 
class OrderRepository {
    async findById(id: number) {
        return Order.findOne({ where: { id } });
    }

    async getAll() {
        return Order.findAll()
    }

    async create(data: {
        date: Date;
        amount: number;
        status: string;
        userId: number;
    }) {
        return Order.create(data);
    }

    async update(id: number, data: Partial<{
        date: Date;
    }>) {
        return Order.update(data, {where: {id}});
    }

    async updateAmmount(id: number, amount: number) {
        const order = await this.findById(id)
        if (order){
            order.amount = amount
            await order.save()
        }
        return order;
    }

    async updateStatus(id: number, status: string) {
        const order = await this.findById(id)
        if (order){
            order.status = status
            await order.save()
        }
        return order;
    }

    async delete(id: number){
        return Order.destroy({where: {id}});
    }
}

export default new OrderRepository();