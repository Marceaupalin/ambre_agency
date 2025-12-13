import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

const initialUsers = [
  {
    id: 1,
    name: 'Jean Dupont',
    email: 'jean.dupont@example.com',
    company: 'TechCorp',
    phone: '+33 6 12 34 56 78',
    status: 'qualified',
    source: 'website_form',
    createdAt: new Date('2024-01-15').toISOString(),
    interactions: [
      { type: 'form', date: new Date('2024-01-15').toISOString(), note: 'Demande de démo produit' },
      { type: 'meeting', date: new Date('2024-01-20').toISOString(), note: 'RDV de présentation' }
    ],
    attachments: []
  },
  {
    id: 2,
    name: 'Marie Martin',
    email: 'marie.martin@startup.fr',
    company: 'StartupInnovante',
    phone: '+33 6 98 76 54 32',
    status: 'contact',
    source: 'demo_request',
    createdAt: new Date('2024-02-10').toISOString(),
    interactions: [
      { type: 'form', date: new Date('2024-02-10').toISOString(), note: 'Demande use case secteur santé' }
    ],
    attachments: []
  },
  {
    id: 3,
    name: 'Pierre Lefebvre',
    email: 'p.lefebvre@industrie.com',
    company: 'Industrie Plus',
    phone: '+33 6 45 67 89 01',
    status: 'client',
    source: 'appointment',
    createdAt: new Date('2024-01-05').toISOString(),
    interactions: [
      { type: 'appointment', date: new Date('2024-01-05').toISOString(), note: 'Premier contact' },
      { type: 'payment', date: new Date('2024-02-01').toISOString(), note: 'Prestation réglée - Audit IA' }
    ],
    attachments: []
  }
];

const initialProjects = [
  {
    id: 1,
    name: 'Audit IA - Industrie Plus',
    clientId: 3,
    status: 'in_progress',
    priority: 'high',
    startDate: new Date('2024-02-01').toISOString(),
    endDate: new Date('2024-04-30').toISOString(),
    description: 'Audit complet des processus pour intégration IA',
    budget: 25000,
    progress: 60,
    team: ['Consultant IA', 'Data Scientist']
  },
  {
    id: 2,
    name: 'POC Computer Vision - TechCorp',
    clientId: 1,
    status: 'planned',
    priority: 'medium',
    startDate: new Date('2024-03-15').toISOString(),
    endDate: new Date('2024-06-15').toISOString(),
    description: 'Développement POC vision par ordinateur',
    budget: 35000,
    progress: 10,
    team: ['Lead Developer', 'ML Engineer']
  },
  {
    id: 3,
    name: 'Use Case Santé - StartupInnovante',
    clientId: 2,
    status: 'proposal',
    priority: 'low',
    startDate: null,
    endDate: null,
    description: 'Étude de faisabilité IA dans le secteur santé',
    budget: 15000,
    progress: 0,
    team: []
  }
];

const initialOffers = [
  {
    id: 1,
    type: 'internship',
    title: 'Stage Data Scientist - 6 mois',
    description: 'Rejoignez notre équipe pour travailler sur des projets IA innovants',
    status: 'published',
    publishDate: new Date('2024-02-01').toISOString(),
    expiryDate: new Date('2024-06-01').toISOString(),
    location: 'Paris / Remote',
    department: 'R&D',
    requirements: ['Bac+4/5 en Data Science', 'Python, TensorFlow', 'Curiosité et autonomie'],
    applications: 12
  },
  {
    id: 2,
    type: 'article',
    title: "L'IA au service de l'industrie 4.0",
    description: 'Article de blog sur nos cas d\'usage industriels',
    status: 'draft',
    publishDate: null,
    expiryDate: null,
    author: 'Équipe Horama',
    category: 'Blog',
    content: 'Contenu de l\'article en cours de rédaction...',
    applications: 0
  },
  {
    id: 3,
    type: 'job',
    title: 'Ingénieur Machine Learning Senior',
    description: 'Poste CDI pour renforcer notre équipe ML',
    status: 'published',
    publishDate: new Date('2024-01-15').toISOString(),
    expiryDate: new Date('2024-05-15').toISOString(),
    location: 'Paris',
    department: 'Engineering',
    requirements: ['5+ ans d\'expérience ML', 'Python, PyTorch', 'Leadership technique'],
    applications: 8
  }
];

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('horama_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('horama_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [offers, setOffers] = useState(() => {
    const saved = localStorage.getItem('horama_offers');
    return saved ? JSON.parse(saved) : initialOffers;
  });

  useEffect(() => {
    localStorage.setItem('horama_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('horama_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('horama_offers', JSON.stringify(offers));
  }, [offers]);

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Math.max(...users.map(u => u.id), 0) + 1,
      createdAt: new Date().toISOString(),
      interactions: [],
      attachments: []
    };
    setUsers([...users, newUser]);
    return newUser;
  };

  const updateUser = (id, updates) => {
    setUsers(users.map(user => user.id === id ? { ...user, ...updates } : user));
  };

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const addInteraction = (userId, interaction) => {
    setUsers(users.map(user =>
      user.id === userId
        ? { ...user, interactions: [...user.interactions, { ...interaction, date: new Date().toISOString() }] }
        : user
    ));
  };

  const addProject = (project) => {
    const newProject = {
      ...project,
      id: Math.max(...projects.map(p => p.id), 0) + 1,
      progress: 0
    };
    setProjects([...projects, newProject]);
    return newProject;
  };

  const updateProject = (id, updates) => {
    setProjects(projects.map(project => project.id === id ? { ...project, ...updates } : project));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const addOffer = (offer) => {
    const newOffer = {
      ...offer,
      id: Math.max(...offers.map(o => o.id), 0) + 1,
      applications: 0
    };
    setOffers([...offers, newOffer]);
    return newOffer;
  };

  const updateOffer = (id, updates) => {
    setOffers(offers.map(offer => offer.id === id ? { ...offer, ...updates } : offer));
  };

  const deleteOffer = (id) => {
    setOffers(offers.filter(offer => offer.id !== id));
  };

  const value = {
    users,
    projects,
    offers,
    addUser,
    updateUser,
    deleteUser,
    addInteraction,
    addProject,
    updateProject,
    deleteProject,
    addOffer,
    updateOffer,
    deleteOffer
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
