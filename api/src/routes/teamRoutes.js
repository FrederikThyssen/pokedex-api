import express from 'express';
import { getAllTeams, getOneTeamById, createTeam, updateTeam } from '../controllers/teamController.js';

const router = express.Router();

// Route GET /teams
router.get('/', getAllTeams);
router.get('/:id', getOneTeamById);

router.post('/', createTeam);

router.patch('/:id', updateTeam);


export default router;