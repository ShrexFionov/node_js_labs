import { Request, Response, NextFunction } from 'express';
import userService from '../services/user.service';

 
class UserController {
    async registration(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password, first_name, last_name, avatar } = req.body;
            if (!email || !password) {
                return res.status(400).json({ 
                    message: "Не корректно указаны email или пароль!" 
                });
            }

            const data = await userService.registration(
                email, password, first_name, last_name, avatar
            );

            return res.json(data);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

 
    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const data = await userService.login(email, password);
            return res.json(data);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

 
    async activate(req: Request<{ link: string }>, res: Response) {
        try {
            const activationLink = req.params.link;
            const user = await userService.activate(activationLink);
            return res.json(user);
        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

 
    async forgotPassword(req: Request, res: Response) {
        try {
            const { email } = req.body;
            const message = await userService.forgotPassword(email);
            return res.status(200).json({ message });
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

 
    async resetPassword(req: Request<{ token: string }>, res: Response) {
        try {
            const { password } = req.body;
            const { token } = req.params;
            const message = await userService.resetPassword(token, password);
            return res.status(200).json({ message });
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

 
    async check(req: Request, res: Response) {
        return res.json({ message: "All correct!" });
    }
}

export default new UserController();