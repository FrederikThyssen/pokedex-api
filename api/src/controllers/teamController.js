import Team from '../models/Team.js';

const getAllTeams = async (req, res) => {
  const teams = await Team.findAll();
  res.json(teams);

}

const getOneTeamById = async (req, res) => {
    const id = req.params.id;

    
    const team = await Team.findByPk(id);
    res.json(team);

}


export { getAllTeams, getOneTeamById };