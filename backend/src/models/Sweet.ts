import { Model, DataTypes, Optional } from "sequelize";
import sequelize from "../config/database";

interface SweetAttributes {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

interface SweetCreationAttributes extends Optional<SweetAttributes, "id"> {}

class Sweet
  extends Model<SweetAttributes, SweetCreationAttributes>
  implements SweetAttributes
{
  public id!: number;
  public name!: string;
  public category!: string;
  public price!: number;
  public quantity!: number;
}

Sweet.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
  },
  {
    sequelize,
    tableName: "sweets",
  }
);

export default Sweet;
