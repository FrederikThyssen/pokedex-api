import { Team } from '../models/index.js';
import Joi from 'joi';
import { StatusCodes } from 'http-status-codes';

const getAllTeams = async (req, res, next) => {
  try {
    const teams = await Team.findAll();
    res.json(teams);
  } catch (error) {
    next(error);
  }
};

const getOneTeamById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const team = await Team.findByPk(id);
    
    if (!team) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Équipe non trouvée' 
      });
    }
    
    res.json(team);
  } catch (error) {
    next(error);
  }
};

const createTeam = async (req, res, next) => {
  try {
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
    const newTeam = await Team.create({ name, description }); 
    res.status(StatusCodes.CREATED).json(newTeam);
  } catch (error) {
    next(error);
  }
};

const updateTeam = async (req, res, next) => {
  try {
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
  } catch (error) {
    next(error);
  }
};

const deleteTeam = async (req, res, next) => {
  try {
    const id = req.params.id;
    await Team.destroy({
      where: { id }
    }); 
    res.json({ message: 'Équipe supprimée avec succès' }); 
  } catch (error) {
    next(error);
  }
};

const addPokemonToTeam = async (req, res, next) => {
  try {
    const idTeam = req.params.id;
    const idPokemon = req.body.pokemon_id;
    const team = await Team.findByPk(idTeam);
    
    if (!team) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Équipe non trouvée' 
      });
    }
    
    await team.addPokemon(idPokemon);
    res.json({ message: 'Pokemon ajouté avec succès' });
  } catch (error) {
    next(error);
  }
};

const deletePokemonFromTeam = async (req, res, next) => {
  try {
    const idTeam = req.params.id;
    const idPokemon = req.params.pokemonId;
    const team = await Team.findByPk(idTeam); 
    
    if (!team) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Équipe non trouvée' 
      });
    }
    
    await team.removePokemon(idPokemon);
    res.json({ message: 'Pokemon supprimé avec succès' });
  } catch (error) {
    next(error);
  }
};

export { 
  getAllTeams,
  getOneTeamById,
  createTeam,
  updateTeam, 
  deleteTeam, 
  addPokemonToTeam, 
  deletePokemonFromTeam
};