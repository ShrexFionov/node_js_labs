import { Order } from '../models';

export class OrderDto {
    id: number;
    date: Date;

    constructor(model: Order) {
        this.id = model.id;
        this.date = model.date
    }
}
 