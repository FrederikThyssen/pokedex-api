
import Pokemon from '../models/Pokemon.js';

const getAllPokemons = async (req, res) => {
  const pokemons = await Pokemon.findAll();
  res.json(pokemons);
};

const getOnePokemonById = async (req, res) => {
    const id = req.params.id;
    const pokemon = await Pokemon.findByPk(id);
    res.json(pokemon);

}

export { getAllPokemons, getOnePokemonById };