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

const createTeam = async (req, res) => {
    const { name, description } = req.body;
    const newTeam = await Team.create({ name, description}); 
    res.json(newTeam);
  }

  const updateTeam = async (req, res) => {
  const id = req.params.id;
  const { name, description } = req.body;

  await Team.update(
    { name, description },  
    { where: { id } }
  );
  
  res.json({ message: 'Équipe modifiée avec succès' });       
};


export { getAllTeams, getOneTeamById, createTeam, updateTeam };