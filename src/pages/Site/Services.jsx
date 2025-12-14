import { useEffect, useState, useRef } from 'react'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { Eye, ShieldCheck, FileText, Cpu, Server, CheckCircle, ArrowRight, Shield, Globe, Video, Activity, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTilt } from '../../hooks/useTilt'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Services.css'
import { useLanguage } from '../../context/LanguageContext'

const ServiceItem = ({ service, index, isActive, setRef }) => {
    // Inner tilt (visual only)
    const tiltRef = useTilt({ max: 2, perspective: 2000, scale: 1.005 })
    const { t } = useLanguage()

    // Combine refs if needed, or just apply setRef to the outer wrapper

    return (
        /* Outer Wrapper: Controlled by Parent */
        <div
            ref={setRef}
            className={`service-wrapper reveal-on-scroll ${index % 2 === 0 ? 'slide-right' : 'slide-left'} ${isActive ? 'is-active' : ''}`}
            style={{ marginBottom: '2rem' }}
        >
            {/* Inner Card: Handles 3D Tilt + Glass Styles */}
            <div className="service-detailed-card liquid-glass" ref={tiltRef}>
                <div className="shimmer-layer"></div>

                <div className="service-header">
                    <div className="service-icon-wrapper">
                        {service.icon}
                    </div>
                    <div className="service-title-block">
                        <h2>{service.title}</h2>
                        <p className="service-subtitle">{service.subtitle}</p>
                    </div>
                </div>

                <div className="service-grid">
                    <div className="service-column">
                        <h4>{t('service_problems')}</h4>
                        <ul>
                            {service.problems.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="service-column">
                        <h4>{t('service_solutions')}</h4>
                        <ul>
                            {service.solutions.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="service-column highlight">
                        <h4>{t('service_results')}</h4>
                        <ul>
                            {service.results.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="service-column">
                        <h4>{t('service_deployment')}</h4>
                        <p>{service.deployment}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

const DeploymentOption = ({ title, icon, items }) => {
    const tiltRef = useTilt({ max: 5, perspective: 1500, scale: 1.01 })

    return (
        <div className="deployment-card liquid-glass reveal-on-scroll" ref={tiltRef}>
            <div className="shimmer-layer"></div>
            <div className="deployment-header">
                {icon}
                <h3>{title}</h3>
            </div>
            <ul>
                {items.map((item, i) => (
                    <li key={i}><CheckCircle size={16} className="check-icon" /> {item}</li>
                ))}
            </ul>
        </div>
    )
}

const ServicesPage = () => {
    useScrollReveal()
    const { t } = useLanguage()
    const [activeIndex, setActiveIndex] = useState(0)
    const cardRefs = useRef([])

    // Central Controller Logic
    useEffect(() => {
        const handleScroll = () => {
            const center = window.innerHeight / 2
            let minDistance = Infinity
            let closestIndex = -1

            cardRefs.current.forEach((el, index) => {
                if (!el) return
                const rect = el.getBoundingClientRect()
                // Distance from center of card to center of viewport
                const cardCenter = rect.top + rect.height / 2
                const dist = Math.abs(cardCenter - center)

                if (dist < minDistance) {
                    minDistance = dist
                    closestIndex = index
                }
            })

            // Only update if clearly the best candidate (optional: add buffer)
            // Or just precise center
            if (closestIndex !== -1 && closestIndex !== activeIndex) {
                setActiveIndex(closestIndex)
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        handleScroll() // Initial check

        return () => window.removeEventListener('scroll', handleScroll)
    }, [activeIndex]) // Dependency on activeIndex might cause re-bind, but strict check avoids loop. 
    // Actually safe to remove dependency on activeIndex inside listener, but we need previous value? 
    // No, setState handles it.

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const services = [
        {
            icon: <Eye size={40} />,
            title: "Détection & suivi d'objets",
            subtitle: "Solutions complètes d'object detection, tracking et counting pour applications industrielles et de surveillance",
            problems: ["Surveillance de zones sensibles", "Comptage de personnes/véhicules", "Suivi d'objets en mouvement", "Détection d'intrusions"],
            solutions: ["Modèles YOLO optimisés", "Tracking multi-objets (DeepSORT)", "Détection en temps réel", "Algorithmes de comptage précis"],
            results: ["Précision >95%", "Latence <50ms", "24/7 fiabilité", "Réduction coûts surveillance"],
            deployment: "Edge computing, serveurs on-prem, intégration caméras IP"
        },
        {
            icon: <ShieldCheck size={40} />,
            title: "Inspection visuelle & contrôle qualité",
            subtitle: "Automatisation de l'inspection qualité pour l'industrie manufacturière avec détection de défauts microscopiques",
            problems: ["Contrôle qualité manuel lent", "Défauts microscopiques", "Variabilité humaine", "Cadences industrielles élevées"],
            solutions: ["Vision industrielle haute résolution", "IA de classification des défauts", "Inspection multi-spectrale", "Systèmes d'éclairage adaptatifs"],
            results: ["Détection défauts 0.1mm", "Cadence >1000 pièces/h", "Réduction faux positifs 90%", "ROI <12 mois"],
            deployment: "Intégration lignes de production, systèmes PLC, reporting MES"
        },
        {
            icon: <FileText size={40} />,
            title: "OCR & lecture de documents",
            subtitle: "Extraction automatique de données à partir de documents, compteurs, écrans et interfaces visuelles",
            problems: ["Saisie manuelle de données", "Documents variés/dégradés", "Relevés de compteurs", "Écritures manuscrites"],
            solutions: ["OCR multi-langues avancé", "Reconnaissance écriture manuscrite", "Extraction de données structurées", "Preprocessing d'images adaptatif"],
            results: ["Précision texte >99%", "Support 50+ langues", "Traitement temps réel", "Réduction erreurs 95%"],
            deployment: "APIs REST, intégration ERP/CRM, batch processing"
        },
        {
            icon: <Cpu size={40} />,
            title: "Edge AI & embarqué",
            subtitle: "Déploiement de modèles IA sur dispositifs edge, caméras intelligentes et systèmes embarqués",
            problems: ["Latence réseau critique", "Bande passante limitée", "Confidentialité données", "Fiabilité connexion"],
            solutions: ["Optimisation modèles (ONNX/TensorRT)", "Quantification et pruning", "Déploiement multi-plateformes", "Edge computing distribué"],
            results: ["Latence <10ms", "Consommation optimisée", "Fonctionnement offline", "Sécurité renforcée"],
            deployment: "Jetson, Intel NUC, caméras IP, dispositifs IoT industriels"
        },
        {
            icon: <Server size={40} />,
            title: "MLOps on-prem",
            subtitle: "Pipeline complet CI/CD, monitoring, versioning et gouvernance pour modèles Computer Vision",
            problems: ["Dérive des modèles", "Déploiement complexe", "Monitoring performance", "Gouvernance IA"],
            solutions: ["Pipeline MLOps automatisé", "Monitoring drift detection", "A/B testing modèles", "Versioning données/modèles"],
            results: ["Time-to-production -70%", "Uptime >99.9%", "Détection drift automatique", "Conformité réglementaire"],
            deployment: "Kubernetes, Docker, infrastructure on-prem, cloud hybride"
        }
    ];

    return (
        <>
            <Navbar />
            <div className="services-page">
                {/* Hero Section */}
                <div className="services-hero container reveal-on-scroll">
                    <h1 className="page-title">{t('services_page_title')}</h1>
                    <p className="page-subtitle">{t('services_page_subtitle')}</p>
                </div>

                {/* Services List */}
                <div className="container services-list">
                    {services.map((service, index) => (
                        <ServiceItem
                            key={index}
                            service={service}
                            index={index}
                            isActive={index === activeIndex}
                            setRef={(el) => (cardRefs.current[index] = el)}
                        />
                    ))}
                </div>

                {/* Deployment Options */}
                <div className="deployment-section container section-spacer">
                    <h2 className="section-title text-center reveal-on-scroll delay-100">{t('services_deployment_title')}</h2>
                    <p className="text-center section-subtitle reveal-on-scroll delay-200">{t('services_deployment_subtitle')}</p>

                    <div className="deployment-grid reveal-on-scroll delay-300">
                        <DeploymentOption
                            title={t('services_dep_local_title')}
                            icon={<Shield size={32} color="var(--oxford-blue)" />}
                            items={[
                                "Infrastructure entièrement contrôlée",
                                "Serveurs dédiés dans vos locaux",
                                "Contrôle total des données",
                                "Latence ultra-faible",
                                "Conformité réglementaire maximale"
                            ]}
                        />
                        <DeploymentOption
                            title={t('services_dep_cloud_title')}
                            icon={<Globe size={32} color="var(--salmon)" />}
                            items={[
                                "Solutions cloud européennes certifiées",
                                "Hébergement France/Europe",
                                "Certification SecNumCloud",
                                "Chiffrement bout-en-bout",
                                "Audit trails complets"
                            ]}
                        />
                    </div>
                </div>

                {/* CTA */}
                <div className="container section-spacer cta-section text-center reveal-on-scroll">
                    <h2>{t('services_cta_title')}</h2>
                    <p>{t('services_cta_desc')}</p>
                    <Link to="/contact" className="btn btn-primary">{t('services_cta_btn')} <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} /></Link>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ServicesPage
