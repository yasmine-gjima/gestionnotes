# Application Web de Gestion de Notes Personnelles

Projet full-stack : API REST **Laravel 11** avec **Laravel Sanctum** (jetons), base **SQLite**, et interface **React 18** (Vite, React Router, Axios, Tailwind CSS).

## Arborescence

- `backend/` — Application Laravel (API uniquement)
- `frontend/` — Single Page Application React

## Prérequis

- PHP 8.2+, Composer, extension PDO SQLite
- Node.js 18+ et npm

## Configuration du backend

```bash
cd backend
composer install
copy .env.example .env   # ou cp sous Unix / macOS
php artisan key:generate
```

Vérifier dans `.env` que la base SQLite est bien utilisée (valeurs par défaut du fichier d’exemple) :

- `DB_CONNECTION=sqlite`
- Le fichier `database/database.sqlite` doit exister (déjà créé par Laravel après migration initiale ; sinon : `New-Item database/database.sqlite` sous PowerShell ou `touch database/database.sqlite` sous Unix).

Puis :

```bash
php artisan migrate:fresh --seed
```

Cela crée un utilisateur de démonstration :

- **Email :** `demo@example.com`
- **Mot de passe :** `password`

Lancer le serveur API :

```bash
php artisan serve
```

L’API est disponible sous `http://localhost:8000/api`.

## Configuration du frontend

```bash
cd frontend
npm install
copy .env.example .env   # ajuster VITE_API_URL si besoin
```

Par défaut, `VITE_API_URL=http://localhost:8000/api`.

Lancer le serveur de développement :

```bash
npm run dev
```

Ouvrir l’URL affichée par Vite (en général `http://localhost:5173`).

## Endpoints API

| Méthode | Route             | Description                                              |
| ------- | ----------------- | -------------------------------------------------------- |
| POST    | `/api/register`   | Inscription (nom, email, mot de passe)                   |
| POST    | `/api/login`      | Connexion ; réponse avec jeton Bearer                    |
| POST    | `/api/logout`     | Révoque le jeton courant (authentifié)                   |
| GET     | `/api/notes`      | Liste des notes de l’utilisateur (tri date décroissante) |
| POST    | `/api/notes`      | Création                                                 |
| PUT     | `/api/notes/{id}` | Mise à jour                                              |
| DELETE  | `/api/notes/{id}` | Suppression                                              |

Les notes ont une priorité stockée sous forme de chaîne : `low`, `medium`, `high` (affichage français dans l’interface).

## Fonctionnalités de l’interface

- Pages `/login`, `/register`, `/notes` (protégée)
- CRUD complet avec messages de succès ou d’erreur
- Filtrage par priorité, recherche texte, export JSON (bonus)
- Badges de priorité colorés et dates en français

## Build de production du frontend

```bash
cd frontend
npm run build
```

Les fichiers statiques sont générés dans `frontend/dist`.
