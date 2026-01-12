import 'dotenv/config';
import express from 'express';
import teamRoutes from './routes/teamRoutes.js';
import pokemonRoutes from './routes/pokemonRoutes.js';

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

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});