export const articles = [
    {
        id: 1,
        tag: 'Technologie',
        title: 'Vision par ordinateur : les dernières avancées du Deep Learning',
        excerpt: "Découvrez comment les nouvelles architectures de réseaux de neurones révolutionnent la détection d'objets en temps réel.",
        date: '28 octobre 2025',
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80', /* AI Brain/Chip */
        content: `
            <p>La vision par ordinateur a connu des progrès spectaculaires ces dernières années, notamment grâce l'évolution des architectures de Deep Learning. Les modèles de type Transformer, initialement conçus pour le traitement du langage naturel, s'imposent désormais comme la nouvelle référence pour l'analyse d'images.</p>
            
            <h3>L'avènement des Vision Transformers (ViT)</h3>
            <p>Contrairement aux réseaux de neurones convolutionnels (CNN) traditionnels qui analysent les images pixel par pixel, les Vision Transformers découpent l'image en "patches" et analysent les relations globales entre ces fragments. Cette approche permet une meilleure compréhension du contexte et une robustesse accrue face aux occlusions.</p>

            <h3>Applications en temps réel</h3>
            <p>L'un des défis majeurs restait la lourdeur de ces modèles. Cependant, les récentes optimisations (quantization, pruning) permettent désormais de faire tourner ces modèles sur des dispositifs Edge (caméras intelligentes, drones) avec une latence inférieure à 50ms.</p>

            <ul>
                <li>Amélioration de la précision de détection de 15%</li>
                <li>Réduction de la consommation énergétique</li>
                <li>Capacité à traiter des flux vidéo 4K en temps réel</li>
            </ul>

            <p>Chez HORAMA, nous intégrons ces nouvelles architectures dès leur phase de maturité pour offrir à nos clients des solutions toujours plus performantes et résilientes.</p>
        `
    },
    {
        id: 2,
        tag: 'Industrie',
        title: 'L\'IA au service de la sécurité industrielle : Cas d\'usage',
        excerpt: "Comment l'IA prévient les accidents et sécurise les zones dangereuses grâce à la surveillance automatisée 24/7.",
        date: '29 octobre 2025',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80', /* Factory worker/tech */
        content: `
            <p>La sécurité des travailleurs est la priorité absolue dans l'industrie lourde. Les systèmes de vision par ordinateur apportent une couche de sécurité supplémentaire, infatigable et omniprésente, capable de détecter les situations à risque avant qu'elles ne deviennent des accidents.</p>

            <h3>Détection des EPI (Équipements de Protection Individuelle)</h3>
            <p>Nos algorithmes vérifient en temps réel le port du casque, du gilet haute visibilité, des lunettes et des chaussures de sécurité. En cas de manquement, une alerte est envoyée au superviseur ou un signal lumineux est déclenché directement dans la zone concernée.</p>

            <h3>Zones d'exclusion dynamique</h3>
            <p>Autour des machines en mouvement ou des zones de levage, nous définissons des périmètres virtuels. Si un opérateur pénètre dans cette zone alors que la machine est active, le système peut déclencher un arrêt d'urgence ou une alarme sonore immédiate.</p>
        `
    },
    {
        id: 3,
        tag: 'Innovation',
        title: 'Nouvelles normes de détection automatisée',
        excerpt: "Analyse des futures réglementations européennes concernant l'automatisation des contrôles qualité.",
        date: '30 octobre 2025',
        image: 'https://images.unsplash.com/photo-1531746792472-b72e90f20c4f?auto=format&fit=crop&w=800&q=80', /* Abstract data/tech */
        content: `
            <p>L'automatisation des contrôles qualité ne sera bientôt plus une option mais une exigence réglementaire dans certains secteurs critiques comme l'aéronautique et le médical. L'Union Européenne prépare un nouveau cadre normatif pour garantir la traçabilité et la fiabilité des inspections visuelles.</p>

            <p>Ces nouvelles normes imposent :</p>
            <ul>
                <li>L'enregistrement systématique des images de défauts détectés</li>
                <li>L'auditabilité des algorithmes utilisés</li>
                <li>Un taux de faux négatifs inférieur à 0.01%</li>
            </ul>
        `
    },
    {
        id: 4,
        tag: 'Productivité',
        title: 'Optimisation des flux de travail',
        excerpt: "Réduisez les goulots d'étranglement de votre production grâce à l'analyse vidéo intelligente des flux logistiques.",
        date: '31 octobre 2025',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80', /* Warehouse */
        content: `
            <p>Dans un entrepôt ou une usine, la fluidité est synonyme de rentabilité. La Computer Vision permet de transformer les caméras de surveillance passives en capteurs intelligents capables d'analyser les flux en temps réel.</p>
            <p>En analysant les trajectoires des chariots élévateurs et les temps d'attente aux différentes stations, nous pouvons identifier les goulots d'étranglement invisibles à l'œil nu et proposer des réorganisations spatiales ou temporelles pour gagner jusqu'à 20% de productivité.</p>
        `
    },
    {
        id: 5,
        tag: 'Smart City',
        title: 'Le futur de la surveillance intelligente',
        excerpt: "Vers des villes plus sûres et plus fluides : gestion du trafic et sécurité urbaine assistée par IA.",
        date: '01 novembre 2025',
        image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800&q=80', /* City traffic */
        content: "Contenu à venir."
    },
    {
        id: 6,
        tag: 'Sécurité',
        title: 'Cybersécurité et IA : Enjeux 2026',
        excerpt: "Protéger les modèles d'IA contre les attaques adverses : les nouvelles priorités pour les déploiements critiques.",
        date: '02 novembre 2025',
        image: 'https://images.unsplash.com/photo-1563206767-5b1d97285146?auto=format&fit=crop&w=800&q=80', /* Lock/Code */
        content: "Contenu à venir."
    }
];
