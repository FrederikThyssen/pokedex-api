import express from 'express';
import { getAllTeams, getOneTeamById, createTeam } from '../controllers/teamController.js';

const router = express.Router();

// Route GET /teams
router.get('/', getAllTeams);
router.get('/:id', getOneTeamById)

router.post('/', createTeam);


export default router;