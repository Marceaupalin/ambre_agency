export const jobs = [
    {
        id: 1,
        title: "Computer Vision Engineer",
        type: "CDI",
        location: "Paris / Hybride",
        postedAt: "Il y a 2 jours",
        description: "Nous recherchons un expert en Deep Learning pour travailler sur nos architectures de détection temps réel (YOLO, RT-DETR) et optimiser l'inférence sur Edge.",
        fullDescription: `
            <p>En tant que Computer Vision Engineer chez HORAMA, vous rejoindrez notre équipe R&D pour repousser les limites de la vision par ordinateur embarquée.</p>
            
            <h4>Missions</h4>
            <ul>
                <li>Concevoir et entraîner des modèles de détection et de suivi (SOTA) sur nos propres datasets.</li>
                <li>Optimiser les réseaux de neurones pour l'inférence temps réel sur hardware contraint (Jetson, Edge TPU).</li>
                <li>Participer à la veille technologique et à l'implémentation de papiers de recherche.</li>
                <li>Collaborer avec l'équipe MLOps pour l'industrialisation des modèles.</li>
            </ul>

            <h4>Profil recherché</h4>
            <ul>
                <li>Master ou Doctorat en Vision par Ordinateur ou Machine Learning.</li>
                <li>Maîtrise de PyTorch et Python.</li>
                <li>Expérience avec C++ et CUDA est un grand plus.</li>
                <li>Connaissance des outils d'optimisation (TensorRT, ONNX Runtime).</li>
            </ul>
        `,
        skills: ["PyTorch", "CUDA", "TensorRT", "C++"]
    },
    {
        id: 2,
        title: "MLOps Engineer",
        type: "CDI",
        location: "Paris",
        postedAt: "Il y a 1 semaine",
        description: "Participez à la construction de notre plateforme d'entraînement et de déploiement souveraine. Vous serez garant de la robustesse de nos pipelines de données.",
        fullDescription: `
            <p>Nous cherchons un ingénieur MLOps passionné pour automatiser et fiabiliser le cycle de vie de nos modèles d'IA.</p>
            
            <h4>Missions</h4>
            <ul>
                <li>Développer et maintenir nos pipelines CI/CD pour le Machine Learning.</li>
                <li>Gérer notre infrastructure on-premise (Kubernetes, GPU clusters).</li>
                <li>Mettre en place des outils de monitoring de modèles et de data drift.</li>
                <li>Assurer la sécurité et la souveraineté des données.</li>
            </ul>

            <h4>Profil recherché</h4>
            <ul>
                <li>Expérience significative en DevOps et MLOps.</li>
                <li>Maîtrise de Kubernetes, Docker et Linux.</li>
                <li>Expérience avec des outils comme MLflow, Kubeflow ou Airflow.</li>
                <li>Bonne connaissance de Python.</li>
            </ul>
        `,
        skills: ["Kubernetes", "Docker", "MLflow", "Python"]
    },
    {
        id: 3,
        title: "Stage - R&D Vision",
        type: "Stage (6 mois)",
        location: "Remote",
        postedAt: "Il y a 3 jours",
        description: "Sujet de stage : Exploration des Vision Transformers pour la segmentation sémantique en contexte embarqué. Possibilité d'embauche à la clé.",
        fullDescription: `
            <p>Ce stage de fin d'études a pour but d'explorer l'utilisation des Vision Transformers (ViT) pour des tâches de segmentation dans des environnements à ressources limitées.</p>
            
            <h4>Missions</h4>
            <ul>
                <li>État de l'art sur les Efficient ViT.</li>
                <li>Implémentation et benchmarking de différentes architectures.</li>
                <li>Optimisation et quantification des modèles.</li>
                <li>Déploiement sur cible embarquée et évaluation des performances.</li>
            </ul>

            <h4>Profil recherché</h4>
            <ul>
                <li>Étudiant(e) en dernière année d'école d'ingénieur ou Master 2.</li>
                <li>Solides bases en Deep Learning et Vision par Ordinateur.</li>
                <li>Curiosité scientifique et autonomie.</li>
            </ul>
        `,
        skills: ["Research", "PyTorch", "Vision Transformers"]
    }
];
