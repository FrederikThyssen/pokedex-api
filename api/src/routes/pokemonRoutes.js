import express from 'express';
import { getAllPokemons, getOnePokemonById } from '../controllers/pokemonController.js';

const router = express.Router();

/**
 * @swagger
 * /pokemons:
 *   get:
 *     summary: Récupère tous les Pokémons
 *     tags: [Pokemons]
 *     responses:
 *       200:
 *         description: Liste de tous les Pokémons
 */
router.get('/', getAllPokemons);

/**
 * @swagger
 * /pokemons/{id}:
 *   get:
 *     summary: Récupère un Pokémon par son ID
 *     tags: [Pokemons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du Pokémon
 *     responses:
 *       200:
 *         description: Détails du Pokémon
 *       404:
 *         description: Pokémon non trouvé
 */
router.get('/:id', getOnePokemonById);

export default router;