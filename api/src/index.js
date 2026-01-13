import 'dotenv/config';
import express from 'express';
import teamRoutes from './routes/teamRoutes.js';
import pokemonRoutes from './routes/pokemonRoutes.js';
import typeRoutes from './routes/typeRoutes.js';
import authRoutes from './routes/authRoutes.js'
import errorHandler from './middlewares/errorHandler.js';


const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());


// Route de test
app.get('/', (req, res) => {
  res.send('Hello World! Pokédex API is running! 🎮');
});

app.use('/teams', teamRoutes);
app.use('/pokemons', pokemonRoutes);
app.use('/types', typeRoutes);
app.use('/auth', authRoutes)

//Mw d'erreurs
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});