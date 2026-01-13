const signup = async (req, res) => {
    // Récupérer les données du formulaire
  const { username, email, password } = req.body;
   // Hasher le mot de passe
  const hashedPassword = await argon2.hash(password);
  // Créer un nouvel utilisateur dans la base de données
  const newUser = await User.create({
    username,
    email,
    password: hashedPassword
  });
  
  res.json({ message: 'Utilisateur créé avec succès' });  
};

export { signup };