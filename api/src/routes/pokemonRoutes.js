import express from 'express';
import { getAllPokemons, getOnePokemonById } from '../controllers/pokemonController.js';

const router = express.Router();


router.get('/', getAllPokemons);
router.get('/:id', getOnePokemonById)

export default router;