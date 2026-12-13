import { User } from '../models';

 
export class UserDto {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    avatar: string;
    role: string;
    activated: boolean;

    constructor(model: User) {
        this.id = model.id;
        this.email = model.email;
        this.first_name = model.first_name;
        this.last_name = model.last_name;
        this.avatar = model.avatar;
        this.role = model.role;
        this.activated = model.activated;
        // Пароль и токены сюда НЕ попадают!
    }
}
