import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.config";

sequelize.sync({ alter: true });

export class Purchase extends Model {
    public id!: number;
    public name!: string;
    public rating!: number;
    public price!: number;
    public description!: string;
    public color!: string[];
    public quantity!: number;
    public isReturned!: boolean;
    public returnDate!: Date;
}

Purchase.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    rating: {
        type: DataTypes.REAL,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    color: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    isReturned: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    returnDate: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    sequelize,
    modelName: 'Purchase',
    timestamps: true
});