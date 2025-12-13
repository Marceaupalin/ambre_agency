# Guide d'Installation - Horama CRM

## Prérequis

- Node.js (v16+)
- PostgreSQL (v12+)

## Étapes d'installation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer PostgreSQL

Créez une base de données PostgreSQL :

```sql
CREATE DATABASE horama_crm;
```

### 3. Configurer les variables d'environnement

Le fichier `.env` existe déjà. Modifiez-le avec vos informations PostgreSQL :

```env
DB_PASSWORD=votre_mot_de_passe_postgresql
```

**IMPORTANT EN PRODUCTION** : Changez aussi `JWT_SECRET` avec une clé très complexe !

### 4. Initialiser la base de données

```bash
node server/database/init.js
```

Cette commande créera toutes les tables nécessaires.

### 5. Démarrer le backend

```bash
npm run server
```

Le serveur démarre sur http://localhost:5000

### 6. Démarrer le frontend (dans un nouveau terminal)

```bash
npm run dev
```

Le frontend démarre sur http://localhost:5173

### 7. Créer votre compte

1. Accédez à http://localhost:5173
2. Cliquez sur "S'inscrire"
3. Créez votre compte avec :
   - Nom d'utilisateur (3+ caractères)
   - Email valide
   - Mot de passe fort (8+ caractères avec maj, min et chiffre)

## Sécurité

Le système implémente :
- Mots de passe hashés avec bcrypt (12 rounds)
- Tokens JWT avec expiration
- Rate limiting pour prévenir les attaques
- CORS configuré
- Protection XSS et injection SQL
- Helmet pour sécuriser les headers

## API Endpoints

### Authentification
- `POST /api/auth/register` - Créer un compte
- `POST /api/auth/login` - Se connecter
- `GET /api/auth/me` - Récupérer ses informations

### Clients (nécessite authentification)
- `GET /api/users` - Liste
- `POST /api/users` - Créer
- `PUT /api/users/:id` - Modifier
- `DELETE /api/users/:id` - Supprimer
- `POST /api/users/:userId/interactions` - Ajouter interaction

### Projets et Offres
Même structure que les clients.

## En cas de problème

### Le backend ne démarre pas
- Vérifiez que PostgreSQL est démarré
- Vérifiez les identifiants dans `.env`
- Vérifiez que le port 5000 est disponible

### Le frontend ne peut pas se connecter au backend
- Vérifiez que le backend est démarré
- Vérifiez l'URL dans `src/utils/api.js` (doit être http://localhost:5000)
- Vérifiez la console du navigateur pour les erreurs CORS

### Erreur lors de la création de compte
- Vérifiez que le mot de passe respecte les critères
- Vérifiez que le nom d'utilisateur n'est pas déjà pris
