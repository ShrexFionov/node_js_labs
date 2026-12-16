import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 } from 'uuid';
import UserRepository from '../repositories/user.repository';
// import MailService from '../mailService';
import { UserDto } from '../dto/user.dto';

 
class UserService {
    private generateToken(id: number, email: string, role: string) {
        return jwt.sign(
            { id, email, role },
            String(process.env.PRIVATE_KEY),
            { expiresIn: '10h' }
        );
    }

    private generateResetToken(id: number, email: string, role: string) {
        return jwt.sign(
            { id, email, role },
            process.env.RESET_PASSWORD_KEY,
            { expiresIn: '1h' }
        );
    }

 
    async registration(
        email: string, 
        password: string, 
        first_name: string, 
        last_name: string, 
        avatar: string
    ) {
        const candidate = await UserRepository.findByEmail(email);
        if (candidate) {
            throw new Error("Пользователь с таким Email уже зарегистрирован");
        }

        const activationLink = v4();
        const hashedPassword = await bcrypt.hash(password, 3);

        const user = await UserRepository.create({
            email,
            password: hashedPassword,
            first_name,
            last_name,
            avatar: avatar || '/uploads/default-avatar.png',
            role: 'USER',
            activationLink,
        });

        // MailService.sendActivationLink(
        //     user.email,
        //     `http://${process.env.HOST}:${process.env.PORT}/api/users/activate/${activationLink}`
        // );

        const token = this.generateToken(user.id, user.email, user.role);
        return { token, user: new UserDto(user) };
    }


    async login(email: string, password: string) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new Error("Пользователь с таким email не зарегистрирован!");
        }

        const isPassEquals = await bcrypt.compare(password, user.password);

        if (!isPassEquals) {
            throw new Error("Вы ввели неверный email или пароль");
        }

        const token = this.generateToken(user.id, user.email, user.role);

        return { token, user: new UserDto(user) };
    }


    async activate(link: string) {
        const user = await UserRepository.activate(link);

        if (!user) {
            throw new Error("Некорректная ссылка активации");
        }

        return new UserDto(user);
    }

 
    async forgotPassword(email: string) {
        const user = await UserRepository.findByEmail(email);

        if (!user) {
            throw new Error("Пользователь с таким email не зарегистрирован");
        }

        const resetToken = this.generateResetToken(user.id, user.email, user.role);

        await UserRepository.updateResetToken(email, resetToken);

        const resetLink = `http://${process.env.HOST}:${process.env.PORT}/api/reset-password/${resetToken}`;

        // MailService.sendPasswordRecoveryLink(user.email, resetLink);

        return "Ссылка на восстановление пароля отправлена на Ваш email";
    }

 
    async resetPassword(token: string, password: string) {
        try {
            const decoded = jwt.verify(token, process.env.RESET_PASSWORD_KEY);

            if (!decoded) {
                throw new Error("Полученный токен не валиден");
            }

            const hashedPassword = await bcrypt.hash(password, 3);

            await UserRepository.updatePassword(token, hashedPassword);

            return "Пароль успешно изменен!";

        } catch (error) {
            throw new Error("Полученный токен не валиден");
        }
    }
}

export default new UserService();