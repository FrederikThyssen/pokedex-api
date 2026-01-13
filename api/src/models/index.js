import sequelize from '../database/sequelize-client.js';
import Pokemon from './Pokemon.js';
import Type from './Type.js';
import Team from './Team.js';
import User from'./User.js';



Team.belongsToMany(Pokemon, {
  through: 'team_pokemon',
  foreignKey: 'team_id',
  otherKey: 'pokemon_id',
  as: 'pokemons'
});

Pokemon.belongsToMany(Team, {
  through: 'team_pokemon',
  foreignKey: 'pokemon_id',
  otherKey: 'team_id',
  as: 'teams'
});

Type.belongsToMany(Pokemon, {
  through: 'pokemon_type',
  foreignKey: 'type_id', 
  otherKey: 'pokemon_id',
  as: 'pokemons'

});

Pokemon.belongsToMany(Type, {
  through: 'pokemon_type',
  foreignKey: 'pokemon_id',
  otherKey: 'type_id',
  as: 'types'
}); 


export { sequelize, Pokemon, Type, Team, User };