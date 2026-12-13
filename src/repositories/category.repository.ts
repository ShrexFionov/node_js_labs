import { Category } from '../models';

 
class CategoryRepository {
    async findById(id: number) {
        return Category.findOne({ where: { id } });
    }

    async getAll() {
        return Category.findAll()
    }

    async create(data: {
        name: string;
        description: string;
    }) {
        return Category.create(data);
    }

    async update(id: number, data: Partial<{
        name: string;
        description: string;
    }>) {
        return Category.update(data, {where: {id}});
    }

    async delete(id: number){
        return Category.destroy({where: {id}});
    }
}

export default new CategoryRepository();