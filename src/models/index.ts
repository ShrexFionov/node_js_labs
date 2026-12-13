import { DataTypes, Model, Optional } from 'sequelize';
import {seq} from '../config/db'

// USER
interface UserAttributes {
    id: number;
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    avatar: string | null;
    role: string;
    activationLink: string;
    activated: boolean;
    resetPasswordToken: string | null;
}

interface UserCreationAttributes 
    extends Optional<UserAttributes, 'id' | 'activated' | 'resetPasswordToken'> {}

export class User extends Model<UserAttributes, UserCreationAttributes> 
    implements UserAttributes {
        public id!: number;
        public email!: string;
        public password!: string;
        public first_name!: string;
        public last_name!: string;
        public avatar!: string;
        public role!: string;
        public activationLink!: string;
        public activated!: boolean;
        public resetPasswordToken!: string | null;
    }

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
    },

    email: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    first_name: { type: DataTypes.STRING, allowNull: false },
    last_name: { type: DataTypes.STRING, allowNull: false },
    avatar: { type: DataTypes.STRING, allowNull: true },
    role: { type: DataTypes.STRING, allowNull: false },
    activationLink: { type: DataTypes.STRING, allowNull: false },
    activated: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    resetPasswordToken: { type: DataTypes.STRING, allowNull: true }
}, {
    sequelize: seq,
    modelName: 'user',
    tableName: 'users'
});

// REVIEW
interface ReviewAttributes {
    id: number;
    text: string;
    userId: number;
    productId: number;      
}

interface ReviewCreationAttributes
    extends Optional<ReviewAttributes, 'id'> {}

export class Review extends Model<ReviewAttributes, ReviewCreationAttributes>
    implements ReviewAttributes {
        public id!: number;
        public text!: string;
        public userId!: number;
        public productId!: number;
    }

Review.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
    },
    text: { type: DataTypes.STRING, allowNull: false },
    userId: {type: DataTypes.INTEGER,allowNull: false},
    productId: {type: DataTypes.INTEGER, allowNull: false},
}, {
    sequelize: seq,
    modelName: 'review',
    tableName: 'reviews'
})

//ORDER
interface OrderAttributes {
    id: number;
    date: Date;
    amount: number;
    status: string;
    userId: number;
}

interface OrderCreationAttributes
    extends Optional<OrderAttributes, 'id'> {}

export class Order extends Model<OrderAttributes, OrderCreationAttributes>
    implements OrderAttributes {
        public id!: number;
        public date!: Date;
        public amount!: number;
        public status!: string;
        public userId!: number;
    }

Order.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
    },
    date: { type: DataTypes.DATE, allowNull: false },
    amount: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false },
    userId: {type: DataTypes.INTEGER, allowNull: false},
}, {
    sequelize: seq,
    modelName: 'order',
    tableName: 'orders'
});

//ORDER ITEMS
interface OrderItemsAttributes {
    id: number;
    price_at_a_time: number;
    quantity: number;
    orderId: number;
    productId: number;
}

interface OrderItemsCreationAttributes
    extends Optional<OrderItemsAttributes, 'id' | 'quantity'> {}

export class OrderItems extends Model<OrderItemsAttributes, OrderItemsCreationAttributes>
    implements OrderItemsAttributes {
        public id!: number;
        public price_at_a_time!: number;
        public quantity!: number;
        public orderId!: number;
        public productId!: number;
    }

OrderItems.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
    },
    price_at_a_time: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
}, {
    sequelize: seq,
    modelName: 'order_items',
    tableName: 'order_items'
});


//PRODUCT
interface ProductAttributes {
    id: number;
    name: string;
    image: string;
    description: string;
    price: number;
    stock_quantity: number;
    categoryId: number | null;
}

interface ProductCreationAttributes
    extends Optional<ProductAttributes, 'id' | 'stock_quantity'> {}

export class Product extends Model<ProductAttributes, ProductCreationAttributes>
    implements ProductAttributes {
        public id!: number;
        public name!: string;
        public image!: string;
        public description!: string;
        public price!: number;
        public stock_quantity!: number;
        public categoryId!: number | null;
    }

Product.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
    },
    name: { type: DataTypes.STRING, allowNull: false },
    image: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    stock_quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
    categoryId: { type: DataTypes.INTEGER, allowNull: true },
}, {
    sequelize: seq,
    modelName: 'product',
    tableName: 'products'
});


// CATEGORY
interface CategoryAttributes {
    id: number;
    name: string;
    description: string;
}

interface CategoryCreationAttributes
    extends Optional<CategoryAttributes, 'id'> {}

export class Category extends Model<CategoryAttributes, CategoryCreationAttributes>
    implements CategoryAttributes {
        public id!: number;
        public name!: string;
        public description!: string;
    }

Category.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
    },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
}, {
    sequelize: seq,
    modelName: 'category',
    tableName: 'categories'
});


// ASSOCIATIONS 
User.hasMany(Review, {onDelete: "CASCADE",onUpdate:"CASCADE"} )
Review.belongsTo(User)

User.hasMany(Order, {onDelete: "CASCADE",onUpdate:"CASCADE"} )
Order.belongsTo(User)

Order.hasMany(OrderItems, {onDelete: "CASCADE", onUpdate: "CASCADE",foreignKey: { name: 'orderId', allowNull: false },})
OrderItems.belongsTo(Order, {foreignKey: { name: 'orderId', allowNull: false }})

Category.hasMany(Product, {onDelete: "SET NULL", onUpdate: "CASCADE"})
Product.belongsTo(Category)

Product.hasMany(Review, {onDelete: "CASCADE", onUpdate: "CASCADE"})
Review.belongsTo(Product)

Product.hasMany(OrderItems, {
    foreignKey: { name: 'productId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});
OrderItems.belongsTo(Product, {
    foreignKey: { name: 'productId', allowNull: false }
});