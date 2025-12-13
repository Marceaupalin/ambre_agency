# Fonctionnalités du CRM Horama

## Vue d'ensemble

Le CRM Horama est une solution complète de gestion administrative avec 4 modules principaux :

1. Dashboard (Tableau de bord)
2. User Management (Gestion des clients)
3. Projects (Gestion des projets)
4. Offers (Gestion des offres)

---

## 1. Dashboard

### Métriques Clés
- **Total Contacts** : Nombre total de contacts dans le CRM
- **Clients Actifs** : Nombre de clients avec statut "Client"
- **Projets en Cours** : Projets avec statut "En cours"
- **Offres Publiées** : Offres actuellement visibles

### Widgets

#### Interactions Récentes
- Liste chronologique de toutes les interactions
- Icônes visuelles par type (formulaire, réunion, paiement, etc.)
- Informations client associées
- Date et heure précises

#### Projets Actifs
- Vue condensée des projets en cours ou planifiés
- Barre de progression visuelle
- Budget et priorité affichés
- Lien vers le client

#### Répartition par Source
- Graphique en barres des sources de contacts
- Sources disponibles :
  - Formulaire Web
  - Demande Démo
  - Prise RDV
  - Référence
  - Autre

#### Offres Actives
- Liste des offres publiées
- Nombre de candidatures
- Type d'offre (emploi, stage, article)

---

## 2. Gestion des Clients (User Management)

### Liste des Clients

#### Filtres
- Tous
- Contacts (premier contact)
- Qualifiés (lead confirmé)
- Clients (relation commerciale établie)

#### Colonnes du tableau
- Nom
- Entreprise
- Email
- Téléphone
- Statut (badge coloré)
- Source
- Date de création

### Actions sur les Clients

#### Voir Détails
Affiche une vue complète avec :
- Informations personnelles
- Historique des interactions (timeline chronologique)
- Pièces jointes (prévu)

#### Ajouter Interaction
Types d'interactions disponibles :
- Email
- Appel téléphonique
- Réunion
- Formulaire
- Rendez-vous
- Paiement

Chaque interaction comporte :
- Type
- Date automatique
- Note descriptive

#### Modifier
Modification de toutes les informations :
- Nom complet
- Email
- Entreprise
- Téléphone
- Statut
- Source

#### Supprimer
Suppression avec confirmation

### Nouveau Contact
Formulaire complet pour créer un nouveau contact avec tous les champs nécessaires.

---

## 3. Gestion des Projets (Projects)

### Vue Grille
Les projets sont affichés en cartes visuelles avec toutes les informations clés.

### Filtres
- Tous les projets
- Propositions (devis en cours)
- Planifiés (acceptés, à démarrer)
- En cours (en développement)
- Terminés (livrés)

### Informations Projet

#### Données principales
- Nom du projet
- Client associé
- Description
- Statut (badge)
- Priorité (basse, moyenne, haute)

#### Suivi
- Progression en % (modifiable en direct)
- Barre de progression visuelle
- Budget en euros
- Dates de début et fin

#### Équipe
- Liste des membres de l'équipe
- Rôles définis

### Actions

#### Modifier la Progression
Input numérique direct sur la carte pour update le % de progression

#### Éditer le Projet
Formulaire complet pour modifier :
- Informations générales
- Client
- Dates
- Budget
- Équipe
- Statut et priorité

#### Voir Détails
Vue complète avec toutes les informations du projet

---

## 4. Gestion des Offres (Offers)

### Types d'Offres

#### 1. Emplois (Jobs)
- Poste à pourvoir
- Localisation
- Département
- Prérequis (liste)
- Suivi des candidatures
- Date d'expiration

#### 2. Stages (Internships)
- Titre du stage
- Localisation
- Département
- Prérequis
- Durée
- Candidatures reçues

#### 3. Articles (Blog/News)
- Titre
- Auteur
- Catégorie
- Contenu complet
- Date de publication

### Statuts
- **Brouillon** : En cours de rédaction
- **Publié** : Visible sur le site
- **Expiré** : Date d'expiration dépassée

### Actions

#### Publication
Bouton toggle pour publier/dépublier instantanément

#### Modification
Formulaires adaptés selon le type d'offre

#### Suivi
- Nombre de candidatures pour emplois/stages
- Vues et engagement pour articles (prévu)

---

## Fonctionnalités Transversales

### Persistance des Données
- Toutes les données sont sauvegardées dans le localStorage
- Données conservées entre les sessions
- Données pré-remplies pour démonstration

### Design Responsive
- Adaptation mobile et tablette
- Navigation optimisée
- Grilles flexibles

### Interface Utilisateur
- Design moderne et professionnel
- Couleurs cohérentes
- Icônes lucide-react
- Animations subtiles
- Feedback visuel sur les actions

### Navigation
- Sidebar fixe avec 4 sections
- Header avec recherche (à implémenter)
- Notifications (badge 3 - à implémenter)
- Menu utilisateur

---

## Points de Contact Trackés

Le CRM permet de suivre tous les points de contact selon le CDC :

1. **Formulaire rempli** → Type d'interaction "form"
2. **RDV pris** → Type d'interaction "appointment"
3. **Demande use case** → Source "demo_request"
4. **Candidature** → Via module Offers
5. **Prestation réglée** → Type d'interaction "payment"

---

## Cas d'Usage Typiques

### Parcours Lead
1. Contact remplit formulaire web → Création contact avec source "website_form"
2. Qualification du lead → Changement statut vers "qualified"
3. RDV commercial → Ajout interaction "meeting"
4. Création proposition → Nouveau projet statut "proposal"
5. Acceptation → Projet passe "planned" puis "in_progress"
6. Paiement → Interaction "payment", statut contact → "client"
7. Livraison → Projet → "completed"

### Gestion RH
1. Création offre emploi/stage → Module Offers
2. Publication → Toggle status "published"
3. Réception candidatures → Compteur auto
4. Sélection → Création contact si pertinent
5. Expiration automatique → Status "expired"

### Publication de Contenu
1. Rédaction article → Type "article", status "draft"
2. Validation → Publication
3. Diffusion → Visible côté site vitrine (à connecter)

---

## Évolutions Futures Prévues

### Prochaines Fonctionnalités
- Connexion backend API
- Upload de fichiers (pièces jointes)
- Notifications email automatiques
- Export CSV/PDF
- Analytics avancés
- Multi-utilisateurs avec permissions
- Intégration calendrier
- Templates d'email
- Workflow automation
- Recherche globale avancée

### Intégration Site Vitrine
- Synchronisation formulaires de contact
- Publication automatique offres
- Publication articles blog
- API REST pour communication
- Webhooks pour events temps réel
