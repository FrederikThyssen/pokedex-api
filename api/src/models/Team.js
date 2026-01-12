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
  },
    {
    sequelize,
    tableName: 'team',
    timestamps: false,
  }
);

export default Team;
