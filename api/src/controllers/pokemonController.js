import { Pokemon } from '../models/index.js';
import { StatusCodes } from 'http-status-codes';

const getAllPokemons = async (req, res, next) => {
  try {
    const pokemons = await Pokemon.findAll();
    res.json(pokemons);
  } catch (error) {
    next(error);
  }
};

const getOnePokemonById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const pokemon = await Pokemon.findByPk(id);
    
    if (!pokemon) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Pokémon non trouvé' 
      });
    }
    
    res.json(pokemon);
  } catch (error) {
    next(error);
  }
};

export { getAllPokemons, getOnePokemonById };