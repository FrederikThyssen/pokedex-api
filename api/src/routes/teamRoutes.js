import express from 'express';
import authMiddleware from '../middlewares/auth.js';
import { getAllTeams,
         getOneTeamById, 
         createTeam,
         updateTeam,
         deleteTeam,
         addPokemonToTeam,
        deletePokemonFromTeam } from '../controllers/teamController.js';

const router = express.Router();


router.get('/', getAllTeams);
router.get('/:id', getOneTeamById);
router.post('/', authMiddleware, createTeam);
router.post('/:id/pokemons',authMiddleware, addPokemonToTeam);
router.patch('/:id',authMiddleware, updateTeam);
router.delete('/:id',authMiddleware, deleteTeam);
router.delete('/:id/pokemons/:pokemonId',authMiddleware, deletePokemonFromTeam);


export default router;