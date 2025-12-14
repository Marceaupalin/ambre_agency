import { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  getDocs
} from 'firebase/firestore';
import { db } from '../firebase';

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
    name: 'Audit IA - Industrie Plus',
    clientId: 'PLACEHOLDER_ID_3', // Will need to resolve this if seeding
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
    name: 'POC Computer Vision - TechCorp',
    clientId: 'PLACEHOLDER_ID_1',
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
    name: 'Use Case Santé - StartupInnovante',
    clientId: 'PLACEHOLDER_ID_2',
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
    type: 'article',
    title: "L'IA au service de l'industrie 4.0",
    description: 'Article de blog sur nos cas d\'usage industriels',
    status: 'draft',
    publishDate: null,
    expiryDate: null,
    author: 'Équipe Horama',
    category: 'Blog',
    content: `
      <h2>Transformation Industrielle et Intelligence Artificielle</h2>
      <p>L'industrie 4.0 marque un tournant décisif dans la manière dont nous concevons la production et la logistique. Au cœur de cette révolution : l'Intelligence Artificielle.</p>
      
      <h3>Vers une Maintenance Prédictive</h3>
      <p>L'une des applications les plus immédiates et rentables est la maintenance prédictive. En analysant les vibrations, températures et sons de vos machines, nos algorithmes peuvent prédire une panne avant qu'elle ne survienne.</p>
      <ul>
        <li>Réduction des temps d'arrêt non planifiés de 30%</li>
        <li>Augmentation de la durée de vie des équipements</li>
        <li>Optimisation des stocks de pièces de rechange</li>
      </ul>

      <h3>Optimisation de la Chaîne de Production</h3>
      <p>Au-delà de la maintenance, l'IA permet d'optimiser les flux en temps réel. La vision par ordinateur contrôle la qualité à chaque étape, rejetant les pièces défectueuses instantanément et ajustant les paramètres de production pour corriger la dérive.</p>
      
      <blockquote>"L'IA n'est pas une option pour l'industrie de demain, c'est une nécessité de compétitivité." - CEO Horama</blockquote>

      <h3>Conclusion</h3>
      <p>Intégrer ces technologies demande une expertise pointue mais offre un ROI mesurable en moins de 12 mois. Chez Horama, nous accompagnons cette transition.</p>
    `,
    applications: 0
  },
  {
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
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to seed data if empty
  const seedData = async (collectionName, data) => {
    const colRef = collection(db, collectionName);
    const snapshot = await getDocs(colRef);
    if (snapshot.empty) {
      console.log(`Seeding ${collectionName}...`);
      for (const item of data) {
        await addDoc(colRef, item);
      }
    }
  };

  useEffect(() => {
    // Initial Seeding Check (optional, can be removed if not wanted)
    const seed = async () => {
      try {
        await seedData('users', initialUsers);
        // Note: Linking projects to users programmatically during seed is complex without IDs.
        // We'll skip complex relation seeding for now or let users create them.
        await seedData('projects', initialProjects);
        await seedData('offers', initialOffers);
      } catch (error) {
        console.error("Error seeding data:", error);
      }
    };
    seed();

    // Real-time listeners
    const unsubUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
      setUsers(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });

    const unsubProjects = onSnapshot(collection(db, 'projects'), (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });

    const unsubOffers = onSnapshot(collection(db, 'offers'), (snapshot) => {
      setOffers(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });

    setLoading(false);

    return () => {
      unsubUsers();
      unsubProjects();
      unsubOffers();
    };
  }, []);

  const addUser = async (user) => {
    const newUser = {
      ...user,
      createdAt: new Date().toISOString(),
      interactions: user.interactions || [],
      attachments: []
    };
    const docRef = await addDoc(collection(db, 'users'), newUser);
    return { ...newUser, id: docRef.id };
  };

  const updateUser = async (id, updates) => {
    await updateDoc(doc(db, 'users', id), updates);
  };

  const deleteUser = async (id) => {
    await deleteDoc(doc(db, 'users', id));
  };

  const addInteraction = async (userId, interaction) => {
    // We need to fetch the current user to get existing interactions or use arrayUnion
    // However, arrayUnion is cleaner but let's stick to the existing logic pattern for now
    // Actually, updateDoc with arrayUnion is better but 'interactions' is an array of objects.
    // Let's update the whole array for simplicity or use arrayUnion.
    // Since interaction needs a date added, let's construct it first.

    // Simplest way: read the user, add to array, update. 
    // BUT we have the 'users' state already! We can just find the user.
    const user = users.find(u => u.id === userId);
    if (user) {
      const newInteractions = [...(user.interactions || []), { ...interaction, date: new Date().toISOString() }];
      await updateDoc(doc(db, 'users', userId), { interactions: newInteractions });
    }
  };

  const addProject = async (project) => {
    const newProject = {
      ...project,
      progress: 0
    };
    const docRef = await addDoc(collection(db, 'projects'), newProject);
    return { ...newProject, id: docRef.id };
  };

  const updateProject = async (id, updates) => {
    await updateDoc(doc(db, 'projects', id), updates);
  };

  const deleteProject = async (id) => {
    await deleteDoc(doc(db, 'projects', id));
  };

  const addOffer = async (offer) => {
    const newOffer = {
      ...offer,
      applications: 0
    };
    const docRef = await addDoc(collection(db, 'offers'), newOffer);
    return { ...newOffer, id: docRef.id };
  };

  const updateOffer = async (id, updates) => {
    await updateDoc(doc(db, 'offers', id), updates);
  };

  const deleteOffer = async (id) => {
    await deleteDoc(doc(db, 'offers', id));
  };

  const value = {
    users,
    projects,
    offers,
    loading,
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
