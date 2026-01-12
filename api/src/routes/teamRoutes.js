import express from 'express';
import { getAllTeams, getOneTeamById } from '../controllers/teamController.js';

const router = express.Router();

// Route GET /teams
router.get('/', getAllTeams);
router.get('/:id', getOneTeamById)

export default router;