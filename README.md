# Pokédex API

API REST pour gérer un Pokédex avec système d'équipes de Pokémons.

Projet réalisé pendant ma formation de développeur web chez O'clock (semaine 16).

## Le projet

J'ai développé une API qui permet de :
- Consulter les 151 Pokémons de la 1ère génération avec leurs stats
- Voir les différents types (Feu, Eau, Plante, etc.) et leurs Pokémons
- Créer et gérer ses équipes de Pokémons
- S'inscrire et se connecter pour protéger ses équipes

Chaque utilisateur peut créer ses propres équipes et y ajouter jusqu'à 6 Pokémons. Les équipes sont privées : on ne peut modifier que ses propres équipes.

## Technologies

- Node.js + Express pour le serveur
- PostgreSQL pour la base de données
- Sequelize comme ORM
- JWT pour l'authentification
- Argon2 pour le hashage des mots de passe
- Joi pour valider les données
- Swagger pour la documentation interactive

## Installation
```bash
# Cloner le repo
git clone [ton-repo]
cd pokedex-api

# Installer les dépendances
npm install

# Créer la base de données
createdb pokedex
psql -d pokedex -f data/sqlVersion/create_tables.sql
psql -d pokedex -f data/sqlVersion/seeding_tables.sql

# Configurer .env
cp .env.example .env
# Puis éditer .env avec tes identifiants

# Lancer le serveur
npm run dev
```

L'API tourne sur http://localhost:3000

## Variables d'environnement

Créer un fichier `.env` à la racine avec :
```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pokedex
DB_USER=admin_pokedex
DB_PASSWORD=ton_mot_de_passe
JWT_SECRET=ton_secret_complexe_ici
```

## Endpoints principaux

**Pokémons**
- `GET /pokemons` - Liste tous les Pokémons
- `GET /pokemons/:id` - Détails d'un Pokémon

**Types**
- `GET /types` - Liste tous les types
- `GET /types/:id/pokemons` - Pokémons d'un type

**Authentification**
- `POST /auth/signup` - Inscription
- `POST /auth/login` - Connexion (renvoie un token)

**Équipes** (requiert authentification)
- `GET /teams` - Liste des équipes
- `POST /teams` - Créer une équipe
- `PATCH /teams/:id` - Modifier son équipe
- `DELETE /teams/:id` - Supprimer son équipe
- `POST /teams/:id/pokemons` - Ajouter un Pokémon
- `DELETE /teams/:id/pokemons/:pokemonId` - Retirer un Pokémon

## Ce que j'ai approfondi

- Structurer une API complète en architecture MVC
- Gérer les relations Many-to-Many avec Sequelize (équipes ↔ pokémons, pokémons ↔ types)
- Mettre en place un système d'autorisations basé sur la propriété des ressources
- Sécuriser une API avec JWT et validation des entrées
- Gérer les erreurs de manière centralisée avec un middleware dédié

## Améliorations possibles

- Ajouter un système de votes pour les Pokémons
- Permettre de comparer deux Pokémons
- Ajouter la recherche par nom
- Documenter l'API avec Swagger


GitHub [FrederikThyssen](https://github.com/FrederikThyssen) - Formation CDA O'clock 2025-2026