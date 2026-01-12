import { DataTypes, Model } from 'sequelize';
import sequelize from '../database/sequelize-client.js';

class Type extends Model {}

Type.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING(7),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'type',
    timestamps: false,
  }
);

export default Type;