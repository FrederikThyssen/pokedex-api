import express from 'express';
import { getAllPokemons } from '../controllers/pokemonController.js';

const router = express.Router();

// Route GET /teams
router.get('/', getAllPokemons);

export default router;