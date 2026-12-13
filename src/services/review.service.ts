import ReviewRepository from '../repositories/review.repository';
import UserRepository from '../repositories/user.repository';
import ProductRepository from '../repositories/product.repository';

class ReviewService{
    async create(text: string, userId: number, productId: number){
        const find_user = await UserRepository.findById(userId)
        const find_product = await ProductRepository.findById(productId)
        if (find_user !== null && find_product !== null){
            const review = await ReviewRepository.create(
                {text: text, userId: userId, productId: productId}
            ) 
            return review
        }
        var message = ""
        if (!find_user) {
            message += "Указанный пользователь не найден "
        }
        if(!find_product){
            message += "Указанный продукт не найден "
        }
        throw new Error(message);
    }

    async getAll(){
        return await ReviewRepository.getAll()
    }

    async get(id: number){
        const review = await ReviewRepository.findById(id)
        if (review){
            return review
        }
        const message = "Отзыв с id <<"+id+">> не найден"
        throw new Error(message);
    }

    async update(id: number, text: string){
        const review = await ReviewRepository.findById(id)
        if (!review){
            var message = "Отзыв с id <<"+id+">> не найден"
            throw new Error(message);
        }
        await ReviewRepository.update(id, {text: text})
        return ReviewRepository.findById(id);
    }

    async delete(id: number){
        const review = await ReviewRepository.findById(id)
        if (review){
            await ReviewRepository.delete(id)
            const message = "Отзыв с id <<"+id+">> успешно удалён"
            return message
        }
        const message = "Отзыв с id <<"+id+">> не найден"
        throw new Error(message);
    }
}

export default new ReviewService();