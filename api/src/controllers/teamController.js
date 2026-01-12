import Team from '../models/Team.js';

const getAllTeams = async (req, res) => {
  const teams = await Team.findAll();
  res.json(teams);

};

export { getAllTeams };