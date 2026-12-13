import { User } from '../models';

 
class UserRepository {
    async findByEmail(email: string) {
        return User.findOne({ where: { email } });
    }

    async findById(id: number) {
        return User.findOne({ where: { id } });
    }

    async findByActivationLink(link: string) {
        return User.findOne({ where: { activationLink: link } });
    }

    async findByResetToken(token: string) {
        return User.findOne({ where: { resetPasswordToken: token } });
    }

    async create(data: {
        email: string;
        password: string;
        first_name: string;
        last_name: string;
        avatar: string;
        role: string;
        activationLink: string;

    }) {
        return User.create(data);
    }

    async activate(link: string) {
        const user = await this.findByActivationLink(link);

        if (user) {
            user.activated = true;  // TS больше не ругается!
            await user.save();
        }

        return user;
    }

    async updateResetToken(email: string, token: string) {
        const user = await this.findByEmail(email);
        if (user) {
            user.resetPasswordToken = token;
            await user.save();
        }
        return user;
    }

    async updatePassword(token: string, hashedPassword: string) {
        const user = await this.findByResetToken(token);
        if (user) {
            user.password = hashedPassword;
            user.resetPasswordToken = null;
            await user.save();

        }
        return user;
    }

    async update(id: number, data: Partial<{
        email: string;
        first_name: string;
        last_name: string;
        avatar: string;
    }>) {
        return User.update(data, {where: {id}});
    }

    async delete(id: number){
        return User.destroy({where: {id}});
    }
}

export default new UserRepository();