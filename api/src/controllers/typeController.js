import  { Type, Pokemon }  from '../models/index.js';

const getAllTypes = async (req, res) => {
  const types = await Type.findAll();
  res.json(types);

}
const getOneTypeById = async (req, res) => {
    const id = req.params.id;
    const type = await Type.findByPk(id);
    res.json(type);

}    // fonction avec le Type et les pokemons ajout du parametre  id avec {include: Pokemons}
const getPokemonsByType = async (req, res) => {
    const id = req.params.id;
    const pokemonType = await Type.findByPk(id, { 
        include: { model: Pokemon, as: 'pokemons'}
    });
    res.json(pokemonType);
}

export { getAllTypes, getOneTypeById, getPokemonsByType };