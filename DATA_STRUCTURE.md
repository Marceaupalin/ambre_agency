# Structure des Données - CRM Horama

Ce document décrit la structure des données utilisées dans le CRM.

## User (Client/Contact)

```javascript
{
  id: Number,                    // Identifiant unique auto-incrémenté
  name: String,                  // Nom complet
  email: String,                 // Email (unique)
  company: String,               // Nom de l'entreprise
  phone: String,                 // Numéro de téléphone
  status: String,                // 'contact' | 'qualified' | 'client'
  source: String,                // 'website_form' | 'demo_request' | 'appointment' | 'referral' | 'other'
  createdAt: String (ISO Date),  // Date de création
  interactions: Array[],         // Historique des interactions
  attachments: Array[]           // Pièces jointes (à implémenter)
}
```

### Interaction

```javascript
{
  type: String,                  // 'email' | 'call' | 'meeting' | 'form' | 'appointment' | 'payment'
  date: String (ISO Date),       // Date de l'interaction
  note: String                   // Description de l'interaction
}
```

### Status Values
- **contact** : Premier contact, pas encore qualifié
- **qualified** : Lead qualifié, opportunité confirmée
- **client** : Client actif, relation commerciale établie

### Source Values
- **website_form** : Formulaire de contact du site
- **demo_request** : Demande de démonstration
- **appointment** : Prise de rendez-vous
- **referral** : Recommandation/référence
- **other** : Autre source

---

## Project

```javascript
{
  id: Number,                    // Identifiant unique auto-incrémenté
  name: String,                  // Nom du projet
  clientId: Number,              // Référence vers User.id
  status: String,                // 'proposal' | 'planned' | 'in_progress' | 'completed' | 'cancelled'
  priority: String,              // 'low' | 'medium' | 'high'
  startDate: String (ISO Date),  // Date de début (nullable)
  endDate: String (ISO Date),    // Date de fin (nullable)
  description: String,           // Description du projet
  budget: Number,                // Budget en euros
  progress: Number,              // Progression en % (0-100)
  team: Array[String]            // Liste des membres de l'équipe
}
```

### Status Values
- **proposal** : Proposition commerciale en cours
- **planned** : Projet accepté, en attente de démarrage
- **in_progress** : Projet en cours de réalisation
- **completed** : Projet terminé et livré
- **cancelled** : Projet annulé

### Priority Values
- **low** : Priorité basse
- **medium** : Priorité moyenne
- **high** : Priorité haute

---

## Offer

### Structure Commune

```javascript
{
  id: Number,                    // Identifiant unique auto-incrémenté
  type: String,                  // 'job' | 'internship' | 'article'
  title: String,                 // Titre de l'offre
  description: String,           // Description courte
  status: String,                // 'draft' | 'published' | 'expired'
  publishDate: String (ISO Date), // Date de publication (nullable)
  expiryDate: String (ISO Date), // Date d'expiration (nullable)
  applications: Number           // Nombre de candidatures (0 par défaut)
}
```

### Fields Spécifiques - Job & Internship

```javascript
{
  location: String,              // Localisation du poste
  department: String,            // Département/Service
  requirements: Array[String]    // Liste des prérequis
}
```

### Fields Spécifiques - Article

```javascript
{
  author: String,                // Auteur de l'article
  category: String,              // Catégorie
  content: String                // Contenu complet de l'article
}
```

### Status Values
- **draft** : Brouillon, non publié
- **published** : Publié et visible
- **expired** : Expiré (date dépassée)

### Type Values
- **job** : Offre d'emploi (CDI, CDD)
- **internship** : Offre de stage
- **article** : Article de blog

---

## Exemples de Données

### Exemple User

```javascript
{
  id: 1,
  name: "Jean Dupont",
  email: "jean.dupont@example.com",
  company: "TechCorp",
  phone: "+33 6 12 34 56 78",
  status: "qualified",
  source: "website_form",
  createdAt: "2024-01-15T10:00:00.000Z",
  interactions: [
    {
      type: "form",
      date: "2024-01-15T10:00:00.000Z",
      note: "Demande de démo produit"
    },
    {
      type: "meeting",
      date: "2024-01-20T14:30:00.000Z",
      note: "RDV de présentation"
    }
  ],
  attachments: []
}
```

### Exemple Project

```javascript
{
  id: 1,
  name: "Audit IA - Industrie Plus",
  clientId: 3,
  status: "in_progress",
  priority: "high",
  startDate: "2024-02-01T00:00:00.000Z",
  endDate: "2024-04-30T00:00:00.000Z",
  description: "Audit complet des processus pour intégration IA",
  budget: 25000,
  progress: 60,
  team: ["Consultant IA", "Data Scientist"]
}
```

### Exemple Offer - Job

```javascript
{
  id: 3,
  type: "job",
  title: "Ingénieur Machine Learning Senior",
  description: "Poste CDI pour renforcer notre équipe ML",
  status: "published",
  publishDate: "2024-01-15T00:00:00.000Z",
  expiryDate: "2024-05-15T00:00:00.000Z",
  location: "Paris",
  department: "Engineering",
  requirements: [
    "5+ ans d'expérience ML",
    "Python, PyTorch",
    "Leadership technique"
  ],
  applications: 8
}
```

### Exemple Offer - Article

```javascript
{
  id: 2,
  type: "article",
  title: "L'IA au service de l'industrie 4.0",
  description: "Article de blog sur nos cas d'usage industriels",
  status: "draft",
  publishDate: null,
  expiryDate: null,
  author: "Équipe Horama",
  category: "Blog",
  content: "Contenu de l'article en cours de rédaction...",
  applications: 0
}
```

---

## Stockage

### LocalStorage Keys

- `horama_users` : Array de tous les users
- `horama_projects` : Array de tous les projects
- `horama_offers` : Array de toutes les offers

### Format de Stockage

Les données sont stockées au format JSON stringifié dans le localStorage du navigateur.

```javascript
localStorage.setItem('horama_users', JSON.stringify(users));
localStorage.setItem('horama_projects', JSON.stringify(projects));
localStorage.setItem('horama_offers', JSON.stringify(offers));
```

### Initialisation

Si aucune donnée n'existe dans le localStorage, des données de démonstration sont automatiquement créées au premier chargement de l'application.

---

## Relations entre Entités

### User → Projects (One-to-Many)
Un utilisateur peut avoir plusieurs projets.

```javascript
// Trouver tous les projets d'un utilisateur
const userProjects = projects.filter(p => p.clientId === user.id);
```

### Project → User (Many-to-One)
Un projet est associé à un seul client.

```javascript
// Trouver le client d'un projet
const client = users.find(u => u.id === project.clientId);
```

---

## Validation

### Champs Requis

**User:**
- name
- email
- company
- status
- source

**Project:**
- name
- clientId
- description
- status
- priority
- budget

**Offer:**
- type
- title
- description

### Contraintes

- Email doit être valide (format email)
- Budget doit être un nombre positif
- Progress doit être entre 0 et 100
- Les dates doivent être au format ISO
- Status et priority doivent correspondre aux valeurs autorisées

---

## Migration Future vers Backend

Pour une future intégration avec un backend, la structure est prête pour :

1. Ajout de timestamps `createdAt` et `updatedAt`
2. Relations SQL (foreign keys)
3. Indexes sur email, status, type
4. Soft delete (champ `deletedAt`)
5. Audit trail (historique des modifications)
6. UUID au lieu d'auto-increment pour id
7. Validation côté serveur
8. Upload de fichiers pour attachments
