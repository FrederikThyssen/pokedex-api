import express from 'express';
import authMiddleware from '../middlewares/auth.js';
import {
  getAllTeams,
  getOneTeamById,
  createTeam,
  updateTeam,
  deleteTeam,
  addPokemonToTeam,
  deletePokemonFromTeam
} from '../controllers/teamController.js';

const router = express.Router();

/**
 * @swagger
 * /teams:
 *   get:
 *     summary: Récupère toutes les équipes
 *     tags: [Teams]
 *     responses:
 *       200:
 *         description: Liste de toutes les équipes
 */
router.get('/', getAllTeams);

/**
 * @swagger
 * /teams/{id}:
 *   get:
 *     summary: Récupère une équipe par son ID
 *     tags: [Teams]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Détails de l'équipe
 *       404:
 *         description: Équipe non trouvée
 */
router.get('/:id', getOneTeamById);

/**
 * @swagger
 * /teams:
 *   post:
 *     summary: Créer une nouvelle équipe (authentification requise)
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 3
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Équipe créée avec succès
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 */
router.post('/', authMiddleware, createTeam);

/**
 * @swagger
 * /teams/{id}:
 *   patch:
 *     summary: Modifier une équipe (authentification requise)
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 3
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Équipe modifiée avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Vous ne pouvez pas modifier cette équipe
 *       404:
 *         description: Équipe non trouvée
 */
router.patch('/:id', authMiddleware, updateTeam);

/**
 * @swagger
 * /teams/{id}:
 *   delete:
 *     summary: Supprimer une équipe (authentification requise)
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Équipe supprimée avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Vous ne pouvez pas supprimer cette équipe
 *       404:
 *         description: Équipe non trouvée
 */
router.delete('/:id', authMiddleware, deleteTeam);

/**
 * @swagger
 * /teams/{id}/pokemons:
 *   post:
 *     summary: Ajouter un Pokémon à une équipe (authentification requise)
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pokemon_id
 *             properties:
 *               pokemon_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Pokémon ajouté avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Vous ne pouvez pas modifier cette équipe
 *       404:
 *         description: Équipe non trouvée
 */
router.post('/:id/pokemons', authMiddleware, addPokemonToTeam);

/**
 * @swagger
 * /teams/{id}/pokemons/{pokemonId}:
 *   delete:
 *     summary: Retirer un Pokémon d'une équipe (authentification requise)
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: pokemonId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pokémon retiré avec succès
 *       401:
 *         description: Non authentifié
 *       403:
 *         description: Vous ne pouvez pas modifier cette équipe
 *       404:
 *         description: Équipe non trouvée
 */
router.delete('/:id/pokemons/:pokemonId', authMiddleware, deletePokemonFromTeam);

export default router;