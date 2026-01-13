import { DataTypes, Model } from 'sequelize';
import sequelize from '../database/sequelize-client.js';

class Team extends Model {}

Team.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'user',
        key: 'id'
      }
    }
  },
  {
    sequelize,
    tableName: 'team',
    timestamps: false,
  }
);

export default Team;
