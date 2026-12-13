import { Review } from '../models';

 
class ReviewRepository {
    async findById(id: number) {
        return Review.findOne({ where: { id } });
    }

    async getAll() {
        return Review.findAll()
    }

    async create(data: {
        text: string;
        userId: number;
        productId: number;
    }) {
        return Review.create(data);
    }

    async update(id: number, data: Partial<{
        text: string;
        userId: number;
        productId: number;
    }>) {
        return Review.update(data, {where: {id}});
    }

    async delete(id: number){
        return Review.destroy({where: {id}});
    }
}

export default new ReviewRepository();