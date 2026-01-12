import express from 'express';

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
router.post('/', createTeam);
router.post('/:id/pokemons', addPokemonToTeam);
router.patch('/:id', updateTeam);
router.delete('/:id', deleteTeam);
router.delete('/:id/pokemons/:pokemonId', deletePokemonFromTeam);


export default router;