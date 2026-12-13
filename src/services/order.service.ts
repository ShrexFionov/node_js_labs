import OrderRepository from '../repositories/order.repository';
import UserRepository from '../repositories/user.repository';

class OrderService {
    async create(
        date: Date,
        amount: number,
        status: string,
        userId: number
    ) {
        const user = await UserRepository.findById(userId);
        if (!user) {
            throw new Error('Указанный пользователь не найден');
        }
        return OrderRepository.create({ date, amount, status, userId });
    }

    async getAll() {
        return OrderRepository.getAll();
    }

    async get(id: number) {
        const order = await OrderRepository.findById(id);
        if (!order) {
            throw new Error(`Заказ с id ${id} не найден`);
        }
        return order;
    }

    async update(id: number, date: Date) {
        const order = await OrderRepository.findById(id);
        if (!order) {
            throw new Error(`Заказ с id ${id} не найден`);
        }
        await OrderRepository.update(id, { date });
        return OrderRepository.findById(id);
    }

    async updateStatus(id: number, status: string) {
        const order = await OrderRepository.findById(id);
        if (!order) {
            throw new Error(`Заказ с id ${id} не найден`);
        }
        return OrderRepository.updateStatus(id, status);
    }

    async updateAmount(id: number, amount: number) {
        const order = await OrderRepository.findById(id);
        if (!order) {
            throw new Error(`Заказ с id ${id} не найден`);
        }
        return OrderRepository.updateAmmount(id, amount);
    }

    async delete(id: number) {
        const order = await OrderRepository.findById(id);
        if (!order) {
            throw new Error(`Заказ с id ${id} не найден`);
        }
        await OrderRepository.delete(id);
        return `Заказ с id ${id} успешно удалён`;
    }
}

export default new OrderService();