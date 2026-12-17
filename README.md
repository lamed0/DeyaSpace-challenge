# Mon carnet de recettes

Test technique DeyaSPACE (stage développeur web). Un petit site pour consulter, chercher et ajouter des recettes de cuisine.

**Site en ligne :** <https://deya-space-challenge.vercel.app/>

**Stack :** React + Vite (front), NestJS (API), Supabase (base de données Postgres et authentification).

## Lancer le projet

Prérequis : Node.js 20 ou plus, et un compte Supabase gratuit.

### 1. Créer la base Supabase

1. Créer un projet sur [supabase.com](https://supabase.com).
2. Dans **SQL Editor**, exécuter le contenu de `supabase/schema.sql` (crée la table `recettes`).
3. Dans **Project Settings → API**, noter l'URL du projet, la clé **anon / publishable** et la clé **service_role / secret**.

### 2. Configurer les variables d'environnement

Copier les deux fichiers d'exemple et remplir les valeurs (les fichiers `.env` ne sont jamais envoyés sur GitHub) :

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

| Fichier | Variable | Valeur |
|---|---|---|
| `backend/.env` | `SUPABASE_URL` | URL du projet (`https://xxxx.supabase.co`) |
| `backend/.env` | `SUPABASE_SERVICE_ROLE_KEY` | clé `service_role` / secrète. **Uniquement côté serveur.** |
| `backend/.env` | `PORT` | optionnel (défaut : `3000`) |
| `frontend/.env` | `VITE_SUPABASE_URL` | la même URL |
| `frontend/.env` | `VITE_SUPABASE_ANON_KEY` | clé `anon` / publishable (publique) |

### 3. Installer, remplir la base, démarrer

Depuis la racine du projet :

```bash
npm run install:all   # installe la racine, backend/ et frontend/
npm run seed          # insère les 5 recettes de recettes.json (ne fait rien si la table n'est pas vide)
npm run dev           # lance l'API (port 3000) et le site (port 5173)
```

Ouvrir ensuite <http://localhost:5173>. En développement, Vite renvoie les appels `/api` vers l'API : le site et l'API partagent la même adresse.

Pour tester la connexion : dans Supabase, **Authentication → Providers → Email**, la case « Confirm email » est souvent activée. Dans ce cas, un nouveau compte doit d'abord cliquer sur le lien reçu par email. Pour un test rapide, on peut la désactiver.

## Comment ça marche

```
Navigateur (React)  ──►  serveur NestJS  ──►  Supabase (table recettes)
        │                    (sert aussi le site)
        └─ Supabase Auth (connexion uniquement)
```

Un seul serveur Node fait tout : il expose l'API sous `/api` et sert le site React construit (`frontend/dist`).

Le site ne parle jamais directement à la table `recettes` : il passe par l'API NestJS, qui utilise la clé `service_role` (gardée côté serveur). La table est protégée par Row Level Security sans politique, donc la clé publique ne peut pas la lire ni l'écrire.

| Route | Accès | Rôle |
|---|---|---|
| `GET /api/recettes` | public | liste des recettes |
| `GET /api/recettes/:id` | public | une recette |
| `POST /api/recettes` | **connecté uniquement** | ajouter une recette |

Pour `POST`, le site envoie le jeton de session Supabase dans l'en-tête `Authorization: Bearer …`. L'API demande à Supabase si ce jeton correspond à un utilisateur, sinon elle répond `401`. Il n'y a pas de code JWT maison.

Le titre vide est refusé à deux endroits : dans le formulaire (message d'erreur) et dans l'API (validation, les espaces seuls comptent comme vide).

## Ce qui est fait

**Étape A (obligatoire)**
- Liste des recettes avec titre, catégorie et temps.
- Clic sur une recette : ingrédients et étapes.
- Barre de recherche sur le titre (« cr » garde « Crêpes »).

**Étape B (obligatoire)**
- Table `recettes` dans Supabase avec les mêmes champs que `recettes.json`, remplie avec les 5 recettes.
- Le site lit les recettes depuis Supabase (via l'API), plus depuis le fichier.
- Formulaire « Ajouter une recette » (titre, catégorie, temps, portions, ingrédients, étapes). La recette est enregistrée et apparaît dans la liste.
- Titre vide : message d'erreur, rien n'est enregistré.

**Étape C (bonus)**
- Filtre par catégorie (Tout, Entrée, Plat, Dessert), combinable avec la recherche.
- Calcul des portions : on change le nombre de personnes et les quantités s'adaptent.
- Connexion avec Supabase Auth : seules les personnes connectées peuvent ajouter une recette. Une page `/login` donne accès au tableau de bord, et un mode **visiteur** (lecture seule) permet de consulter sans compte.
- Design lisible sur téléphone : la page ne défile pas, seules la liste et le détail défilent. Sur téléphone, le détail s'ouvre en plein écran.

**Mise en ligne :** le site est déployé sur Vercel : <https://deya-space-challenge.vercel.app/>. Les étapes sont décrites plus bas.

## Mise en ligne sur Vercel (un seul projet)

Importer le dépôt GitHub sur Vercel **sans rien changer aux réglages** (le fichier `vercel.json` à la racine s'en occupe), ajouter les variables d'environnement, puis cliquer sur **Deploy**.

| Variable | Valeur |
|---|---|
| `SUPABASE_URL` | URL du projet Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | clé `service_role` / secrète |
| `VITE_SUPABASE_URL` | la même URL |
| `VITE_SUPABASE_ANON_KEY` | clé `anon` / publishable |

Comment ça se déploie :
- `vercel.json` installe les dépendances du front et du back (`npm run install:all`), construit les deux (`npm run build`) et publie `frontend/dist` comme site.
- Toutes les adresses `/api/...` sont traitées par une fonction Vercel (`api/index.mjs`) qui lance l'application NestJS construite dans `backend/dist`.
- Les autres adresses (par exemple `/login`) renvoient le site, pour que le rechargement de la page fonctionne.
- Site et API ont la même adresse : pas de CORS à configurer.

Les variables `VITE_…` sont intégrées au moment du build : après un changement, il faut redéployer. Dans Supabase (**Authentication → URL Configuration**), mettre l'adresse du site dans *Site URL*.

La fonction a été testée en local (lecture des recettes, erreurs 404 et 401) puis déployée sur Vercel. En local, on peut aussi tout lancer avec un seul serveur : `npm run build` puis `npm start` (<http://localhost:3000>).

## Ce qui a posé problème ou reste limité

- **Architecture différente de l'énoncé.** Le sujet propose de lire Supabase directement depuis React. J'ai ajouté une API NestJS entre les deux, comme demandé pour ce projet. En développement il y a donc deux processus (`npm run dev` les lance ensemble) ; en local, `npm run build` puis `npm start` suffit : un seul serveur NestJS sert le site et l'API.
- **Node 20 et Supabase.** La bibliothèque `supabase-js` plantait sur Node 20 (pas de WebSocket intégré). Corrigé en ajoutant le paquet `ws` côté API et dans le script de remplissage.
- **Quantités des portions.** Les ingrédients sont du texte libre (« 250 g de farine »). Le calcul ne change que le nombre placé au début de la ligne (virgule décimale acceptée). « Olives noires » ou « 1 pincée de sel » ne sont pas adaptés intelligemment, et les fractions comme « 1/2 » ne sont pas gérées.
- **Pas de tests automatisés.** Les vérifications ont été faites à la main et avec des requêtes `curl` sur l'API.
- **Pas de modification ni de suppression** de recettes : seulement lire et ajouter.

## Outils d'IA utilisés

- **Claude Code (Anthropic)** a été utilisé pour développer l'ensemble de la partie front-end du projet (composants React et styles CSS), ainsi que pour rendre l'application entièrement responsive et adaptée aux différentes tailles d'écran.

## Structure du dépôt

```
backend/    API NestJS (recettes, garde d'authentification, client Supabase)
frontend/   site React + Vite (pages, composants, appels à l'API)
supabase/   schema.sql : création de la table recettes
scripts/    seed.mjs : charge recettes.json dans Supabase
recettes.json   les 5 recettes de départ
```
