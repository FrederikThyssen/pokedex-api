# Carnet de bord


## Jour 1 

Mise en place du projet, des models, controller, routes et mise ne place de server(index.js).
Creation de la BDD, mise en place des 1er routes.

L'énoncer étant tres ouvert et non guider j'utilise claude pour me guider, je lui est transmis toutes les info et doc du projet avec un prompt pour me guider étape par étape en mode prof pédagogique dans le But d'apprendre par moi meme, et de me donner des indices sur la solutions a chaque erreur que je fait jusqu'a réalisation du projet. 

### Exemple d'échange avec claude : 

Claude : 
Avant de coder, rappelle-moi :
Question 1 : Pour récupérer UN Pokémon par son ID, on a besoin de quoi ?

L'ID vient de où ?

Question 2 : Quelle méthode Sequelize on utilise ?

Pokemon.findAll() ?
Pokemon.findByPk() ?
Pokemon.findOne() ?

Question 3 : Dans quel fichier tu vas coder cette fonction ?

Moi : pokemon controller findbypk

Claude : Presque Fred ! 👍
Tu as raison pour 2 choses sur 3 !
✅ Fichier : pokemonController.js
✅ Méthode : findByPk()
❌ Tu n'as pas répondu : L'ID vient de où ?

Question :
Quand on fait une requête GET /pokemons/25, l'ID (25) vient de :

req.body ?
req.params ?
req.query ?

Réfléchis et réponds-moi ! 🤔

Moi : req params

PARFAIT Fred ! 🎉
Maintenant tu as tout pour coder !

À TOI !
Ouvre src/controllers/pokemonController.js
Ta mission : Ajoute la fonction getOnePokemonById
Ce qu'elle doit faire :

Récupérer l'ID depuis req.params
Trouver le Pokémon avec Pokemon.findByPk()
Renvoyer le Pokémon en JSON

Moi : 
```const getOnePokemonById = async (req, res) => {
    const id = req.params.id;
    const pokemon = await Pokemon.findByPk(id);
    res.json(pokemon);

}
```

Claude : PARFAIT Fred ! 🎉
Ton code est nickel !

Maintenant :

Exporte la fonction avec getAllPokemons
Ajoute la route dans pokemonRoutes.js

Fais ces 2 étapes et montre-moi les fichiers modifiés ! 💪import express from 'express';


MOI : 

```import { getAllPokemons, getOnePokemonById } from '../controllers/pokemonController.js';

const router = express.Router();


router.get('/', getAllPokemons);
router.get('/', getOnePokemonById)

export default router; 
```

Claude : Presque Fred ! Une petite erreur ! 🤔

router.get('/', getAllPokemons);
router.get('/', getOnePokemonById)  // ❌ Les deux routes sont sur '/'

Le problème :
Les deux routes ont le même chemin / !
La 2ème route doit être /:id pour récupérer un Pokémon spécifique.


## Jour 2
Etant un peu perdu hier, j'au voulu revoir le CRUD basique et ensuite ajouté la complxité avec la gestion d'erreur status codes, joi et surtout les try catch
du coup j'ai fini mes controllers aujourdhui et ajouter l'authentification. maintenant il me reste plus qu'a modifer tous mes controller avec des try catch ca me prends pas mal de temps mais j'avais besoin de revoir les bases. Try catch terminé.
fin de journée tous les controller sont refactorisés avec Joi et gestion d'erreur avec statusCodes.
BONUS AUTENTIFICATION Check.



