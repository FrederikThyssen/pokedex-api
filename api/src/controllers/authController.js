import jwt from 'jsonwebtoken';
import argon2 from 'argon2';
import Joi from 'joi';
import { StatusCodes } from 'http-status-codes';
import { User } from '../models/index.js';



const signup = async (req, res) => { 
  const schema = Joi.object({
    username: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  });
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({ 
      message: error.details[0].message 
    });
  }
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




const login = async (req, res) => {
  
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({ 
      message: error.details[0].message 
    });
  }
  // Récupérer email, password
  const { email, password } = req.body;
  
  //  Trouver l'user par email : User.findOne({ where: { email } })
  const user = await User.findOne({ where: {email}});

  //  Si user n'existe pas → erreur
  if (!user) {
    return res.status(404).json({ message: 'Utilisateur non trouvé' });
  }
  //  Vérifier password : await argon2.verify(user.password, password)
    const checkPassword = await argon2.verify(user.password, password);
  //  Si password incorrect → erreur
  if (!checkPassword) {
    return res.status(401).json({ message: 'Mot de passe incorrect' });
  }
  // Créer le token : jwt.sign({ userId: user.id }, process.env.JWT_SECRET)
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
  //  Renvoyer le token
  res.json({ token });
};

export { signup, login };