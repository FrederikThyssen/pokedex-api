
import Pokemon from '../models/Pokemon.js';

const getAllPokemons = async (req, res) => {
  const pokemons = await Pokemon.findAll();
  res.json(pokemons);
};

export { getAllPokemons };