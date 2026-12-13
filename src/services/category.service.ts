import CategoryRepository from '../repositories/category.repository';

class CategoryService {
    async create(name: string, description: string) {
        return CategoryRepository.create({ name, description });
    }

    async getAll() {
        return CategoryRepository.getAll();
    }

    async get(id: number) {
        const category = await CategoryRepository.findById(id);
        if (!category) {
            throw new Error(`Категория с id ${id} не найдена`);
        }
        return category;
    }

    async update(id: number, data: { name?: string; description?: string }) {
        const category = await CategoryRepository.findById(id);
        if (!category) {
            throw new Error(`Категория с id ${id} не найдена`);
        }
        await CategoryRepository.update(id, data);
        return CategoryRepository.findById(id);
    }

    async delete(id: number) {
        const category = await CategoryRepository.findById(id);
        if (!category) {
            throw new Error(`Категория с id ${id} не найдена`);
        }
        await CategoryRepository.delete(id);
        return `Категория с id ${id} успешно удалена`;
    }
}

export default new CategoryService();