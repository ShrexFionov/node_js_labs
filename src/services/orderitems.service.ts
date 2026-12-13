import OrderItemsRepository from '../repositories/orderitems.repository';
import OrderRepository from '../repositories/order.repository';
import ProductRepository from '../repositories/product.repository';

class OrderItemsService {
    async create(data: {
        quantity?: number;
        orderId: number;
        productId: number;
    }) {
        const order = await OrderRepository.findById(data.orderId);
        if (!order) {
            throw new Error(`Заказ с id ${data.orderId} не найден`);
        }
        const product = await ProductRepository.findById(data.productId);
        if (!product) {
            throw new Error(`Продукт с id ${data.productId} не найден`);
        }

        return OrderItemsRepository.create({
            price_at_a_time: product.price,
            quantity: data.quantity ?? 1,
            orderId: data.orderId,
            productId: data.productId,
        });
    }

    async getAll() {
        return OrderItemsRepository.getAll();
    }

    async get(id: number) {
        const item = await OrderItemsRepository.findById(id);
        if (!item) {
            throw new Error(`Позиция заказа с id ${id} не найдена`);
        }
        return item;
    }

    async update(id: number, data: {
        quantity?: number;
        orderId?: number;
        productId?: number;
    }) {
        const item = await OrderItemsRepository.findById(id);
        if (!item) {
            throw new Error(`Позиция заказа с id ${id} не найдена`);
        }

        if (data.orderId !== undefined) {
            const order = await OrderRepository.findById(data.orderId);
            if (!order) throw new Error(`Заказ с id ${data.orderId} не найден`);
        }
        if (data.productId !== undefined) {
            const product = await ProductRepository.findById(data.productId);
            if (!product) throw new Error(`Продукт с id ${data.productId} не найден`);
        }

        await OrderItemsRepository.update(id, data);
        return OrderItemsRepository.findById(id);
    }

    async delete(id: number) {
        const item = await OrderItemsRepository.findById(id);
        if (!item) {
            throw new Error(`Позиция заказа с id ${id} не найдена`);
        }
        await OrderItemsRepository.delete(id);
        return `Позиция заказа с id ${id} успешно удалена`;
    }
}

export default new OrderItemsService();