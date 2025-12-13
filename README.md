# HORAMA CRM - Panel d'Administration

CRM complet pour la gestion des clients, projets et offres de Horama.

## Fonctionnalités

### Dashboard
- Vue globale sur les points de contact (formulaires, RDV, demandes)
- Métriques clés : contacts totaux, leads qualifiés, clients actifs
- Projets actifs avec progression
- Historique des interactions récentes
- Répartition des contacts par source
- Offres actives avec candidatures

### Gestion des Clients
- Liste complète avec filtres par statut (Contact, Qualifié, Client)
- Fiche détaillée pour chaque contact
- Historique chronologique des interactions
- Ajout d'interactions (email, appel, réunion, formulaire, RDV, paiement)
- Profil lié aux actions (demande démo, formulaire, prestation réglée)
- Gestion de pièces jointes (prête pour implémentation future)

### Gestion des Projets
- Vue en grille de tous les projets
- Filtres par statut (Proposition, Planifié, En cours, Terminé)
- Indicateurs de priorité et progression
- Association aux clients
- Budget et dates de projet
- Gestion d'équipe
- Modification de la progression en temps réel

### Gestion des Offres
- Trois types d'offres : Emplois, Stages, Articles
- Statut : Brouillon, Publié, Expiré
- Suivi des candidatures pour emplois et stages
- Publication/dépublication en un clic
- Gestion des prérequis et descriptions détaillées
- Dates d'expiration

## Technologies

- React 18 avec Hooks
- React Router pour la navigation
- date-fns pour la gestion des dates
- lucide-react pour les icônes
- localStorage pour la persistance des données
- CSS modules pour le styling

## Installation

```bash
npm install
```

## Démarrage

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:5173](http://localhost:5173)

## Build Production

```bash
npm run build
```

## Structure du Projet

```
src/
├── components/
│   ├── Layout/
│   │   ├── Sidebar.jsx      # Navigation principale
│   │   └── Header.jsx       # En-tête avec recherche
│   └── common/
│       ├── Modal.jsx         # Composant modal réutilisable
│       └── StatusBadge.jsx   # Badges de statut
├── contexts/
│   └── DataContext.jsx       # Gestion d'état globale
├── pages/
│   ├── Dashboard/            # Page d'accueil avec métriques
│   ├── Users/                # Gestion des clients
│   ├── Projects/             # Gestion des projets
│   └── Offers/               # Gestion des offres
├── App.jsx                   # Composant principal
└── main.jsx                  # Point d'entrée
```

## Données Initiales

Le CRM est pré-rempli avec des données de démonstration comprenant :
- 3 contacts exemples (avec différents statuts)
- 3 projets (en cours, planifié, proposition)
- 3 offres (emploi, stage, article)

Toutes les données sont stockées dans le localStorage du navigateur.

## Prochaines Étapes (Intégration avec le Site Vitrine)

1. Connexion avec le backend du site vitrine
2. Gestion réelle des pièces jointes
3. Notifications par email
4. Export de données (CSV, PDF)
5. Tableau de bord analytique avancé
6. Système de permissions et utilisateurs multiples

## Notes

Ce CRM est conçu pour être utilisé comme panel d'administration. Il pourra être intégré au site vitrine de Horama pour gérer :
- Les formulaires de contact du site
- Les demandes de démo
- Les candidatures aux offres d'emploi/stage
- La publication d'articles de blog

## Support

Pour toute question ou suggestion, veuillez contacter l'équipe de développement.
