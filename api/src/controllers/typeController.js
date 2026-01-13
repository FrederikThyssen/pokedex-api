import { Type, Pokemon } from '../models/index.js';
import { StatusCodes } from 'http-status-codes';

const getAllTypes = async (req, res, next) => {
  try {
    const types = await Type.findAll();
    res.json(types);
  } catch (error) {
    next(error);
  }
};

const getOneTypeById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const type = await Type.findByPk(id);
    
    if (!type) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Type non trouvé' 
      });
    }
    
    res.json(type);
  } catch (error) {
    next(error);
  }
};

const getPokemonsByType = async (req, res, next) => {
  try {
    const id = req.params.id;
    const pokemonType = await Type.findByPk(id, { 
      include: { model: Pokemon, as: 'pokemons' }
    });
    
    if (!pokemonType) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Type non trouvé' 
      });
    }
    
    res.json(pokemonType);
  } catch (error) {
    next(error);
  }
};

export { getAllTypes, getOneTypeById, getPokemonsByType };