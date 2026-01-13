import jwt from 'jsonwebtoken';
import argon2 from 'argon2';
import Joi from 'joi';
import { StatusCodes } from 'http-status-codes';
import { User } from '../models/index.js';

const signup = async (req, res, next) => {
  try {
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
    
    const { username, email, password } = req.body;
    const hashedPassword = await argon2.hash(password);
    
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword
    });
    
    res.status(StatusCodes.CREATED).json({ 
      message: 'Utilisateur créé avec succès' 
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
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
    
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({ 
        message: 'Utilisateur non trouvé' 
      });
    }
    
    const checkPassword = await argon2.verify(user.password, password);
    
    if (!checkPassword) {
      return res.status(StatusCodes.UNAUTHORIZED).json({ 
        message: 'Mot de passe incorrect' 
      });
    }
    
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (error) {
    next(error);
  }
};

export { signup, login };