import express from 'express';
import { getAllTeams } from '../controllers/teamController.js';

const router = express.Router();

// Route GET /teams
router.get('/', getAllTeams);

export default router;