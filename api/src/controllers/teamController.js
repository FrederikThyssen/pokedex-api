// Pour l'instant, on simule des données
const getAllTeams = (req, res) => {
  const fakeTeams = [
    { id: 1, name: 'Team Rocket', description: 'Méchants' },
    { id: 2, name: 'Team Plasma', description: 'Autres méchants' }
  ];
  
  res.json(fakeTeams);
};

export { getAllTeams };