import  { Team }  from '../models/index.js';
import Joi from 'joi';
import { StatusCodes } from 'http-status-codes';

const getAllTeams = async (req, res) => {
  const teams = await Team.findAll();
  res.json(teams);

}

const getOneTeamById = async (req, res) => {
    const id = req.params.id;

    
    const team = await Team.findByPk(id);
    res.json(team);

}

const createTeam = async (req, res) => { 
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    description: Joi.string().allow('', null).optional()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({ 
      message: error.details[0].message 
    });
  }
    const { name, description } = req.body;
    const newTeam = await Team.create({ name, description}); 
    res.json(newTeam);
  }

  const updateTeam = async (req, res) => {
    const schema = Joi.object({
    name: Joi.string().min(3).optional(),
    description: Joi.string().allow('', null).optional()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({ 
      message: error.details[0].message 
    });
  }
  const id = req.params.id;
  const { name, description } = req.body;

  await Team.update(
    { name, description },  
    { where: { id } }
  );
  
  res.json({ message: 'Équipe modifiée avec succès' });       
};
const deleteTeam = async (req, res) => {
  const id = req.params.id;
  await Team.destroy({
    where: { id:id }
  }); 
  res.json({ message: 'Équipe supprimée avec succès' }); 
};

const addPokemonToTeam = async (req, res) => {
  const idTeam = req.params.id;
  const idPokemon = req.body.pokemon_id
  const team = await Team.findByPk(idTeam);
  await team.addPokemon(idPokemon);
  res.json({ message: 'Pokemon ajouté avec succée' });

}

const deletePokemonFromTeam = async ( req, res) => {
  const idTeam = req.params.id;
  const idPokemon = req.params.pokemonId;
  const team = await Team.findByPk(idTeam); 
  await team.removePokemon(idPokemon)
  
  res.json({ message: 'Pokemon supprimé avec succée' });
}

export { getAllTeams,
         getOneTeamById,
         createTeam,
         updateTeam, 
         deleteTeam, 
         addPokemonToTeam, 
         deletePokemonFromTeam
        
        };