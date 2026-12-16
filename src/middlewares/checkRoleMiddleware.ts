import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

 
export function checkRole(...roles: string[]) {
    return function (req: Request, res: Response, next: NextFunction) {
        if (req.method === 'OPTIONS') {
            return next();
        }
        
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader) {
                return res.status(401).json({ message: "Пользователь не авторизован!" });
            }

            const token = authHeader.split(' ')[1];
            
            if (!token) {
                return res.status(401).json({ message: "Пользователь не авторизован!" });
            }

            const decoded = jwt.verify(token, process.env.PRIVATE_KEY) as any;

            if (!roles.includes(decoded.role)) {
                return res.status(403).json({ message: "У Вас нет прав на это действие" });
            }

            req.user = decoded;
            next();
        } catch (e) {
            console.log(e)
            return res.status(401).json({ message: "Пользователь не авторизован!" });
        }
    };
}