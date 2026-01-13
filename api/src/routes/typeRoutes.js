import express from 'express';

import { getAllTypes, getOneTypeById, getPokemonsByType } from '../controllers/typeController.js'

const router = express.Router();

router.get('/', getAllTypes);
router.get('/:id', getOneTypeById);
router.get('/:id/pokemons', getPokemonsByType);


export default router;