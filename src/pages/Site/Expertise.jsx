import React, { useEffect, useState, useRef } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { Server, Cpu, Cloud, Code, Database, Shield, Lock, Layers, Activity, GitBranch, Terminal, Eye, ChevronDown } from 'lucide-react'
import { useTilt } from '../../hooks/useTilt'
import { Link } from 'react-router-dom'
import './Expertise.css'
import { useLanguage } from '../../context/LanguageContext'

const TechCard = ({ category, items, icon }) => {
    // ... same as before
    const tiltRef = useTilt({ max: 3, perspective: 1500, scale: 1.01 })
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div
            className={`tech-card-wrapper ${isOpen ? 'is-open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
        >
            <div className="tech-card liquid-glass" ref={tiltRef}>
                <div className="shimmer-layer"></div>
                <div className="tech-header">
                    <div className="tech-header-left">
                        <div className="tech-icon-box">{icon}</div>
                        <h3>{category}</h3>
                    </div>
                    <div className={`tech-chevron ${isOpen ? 'rotate' : ''}`}>
                        <ChevronDown size={20} />
                    </div>
                </div>
                <div className="tech-grid-wrapper">
                    <div className="tech-grid">
                        {items.map((item, idx) => (
                            <div key={idx} className="tech-item">
                                <span className="tech-name">{item.name}</span>
                                <span className="tech-desc">{item.desc}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

const PipelineStep = ({ number, title, desc, details, isActive, isLast }, ref) => {
    // ... same
    return (
        <div ref={ref} className={`pipeline-step reveal-on-scroll ${isActive ? 'is-active' : 'is-inactive'}`}>
            <div className="step-indicator">
                <div className={`step-circle ${isActive ? 'glow' : ''}`}>{number}</div>
            </div>
            <div className="step-content liquid-glass">
                <div className="shimmer-layer"></div>
                <h3>{title}</h3>
                <p className="step-desc">{desc}</p>
                <div className="step-details">
                    {details.map((d, i) => <span key={i} className="detail-tag">{d}</span>)}
                </div>
            </div>
        </div>
    )
}
const PipelineStepWithRef = React.forwardRef(PipelineStep)

const ExpertisePage = () => {
    const { t } = useLanguage()
    useScrollReveal()
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const stack = [
        {
            category: "Frameworks IA",
            icon: <BrainIcon />,
            items: [
                { name: "PyTorch", desc: "Framework principal" },
                { name: "ONNX", desc: "Interopérabilité" },
                { name: "OpenVINO", desc: "Optimisation Intel" },
                { name: "TensorRT", desc: "Accélération NVIDIA" },
                { name: "OpenCV", desc: "Computer Vision" }
            ]
        },
        // ... (Keep static data for now unless I translate it too. User asked for *pages* translation. 
        // Ideally stack items should be translated but that requires moving data to translations.js or mapping keys.
        // For now I will translate the PAGE STRUCTURE text.)
        {
            category: "Modèles & Algorithmes",
            icon: <Eye size={24} />,
            items: [
                { name: "YOLOv8/v9", desc: "Détection temps réel" },
                { name: "RT-DETR", desc: "Transformer temps réel" },
                { name: "SAM", desc: "Segmentation universelle" },
                { name: "CLIP", desc: "Vision-Language" },
                { name: "DeepSORT", desc: "Tracking multi-objets" }
            ]
        },
        {
            category: "Infrastructure & Déploiement",
            icon: <Server size={24} />,
            items: [
                { name: "Kubernetes", desc: "Orchestration" },
                { name: "Docker", desc: "Containerisation" },
                { name: "Triton", desc: "Inférence NVIDIA" },
                { name: "FastAPI", desc: "API haute perf." },
                { name: "Nginx", desc: "Load balancing" }
            ]
        },
        {
            category: "MLOps & Monitoring",
            icon: <Activity size={24} />,
            items: [
                { name: "MLflow", desc: "Lifecycle management" },
                { name: "DVC", desc: "Data versioning" },
                { name: "Weights & Biases", desc: "Tracking exp." },
                { name: "Prometheus", desc: "Monitoring" },
                { name: "Grafana", desc: "Visualisation" }
            ]
        },
        {
            category: "Sécurité & Gouvernance",
            icon: <Shield size={24} />,
            items: [
                { name: "Vault", desc: "Secrets management" },
                { name: "Keycloak", desc: "IAM" },
                { name: "Falco", desc: "Runtime security" },
                { name: "OPA", desc: "Policy as Code" },
                { name: "Cert-Manager", desc: "Certificats" }
            ]
        },
        {
            category: "Hardware & Edge",
            icon: <Cpu size={24} />,
            items: [
                { name: "NVIDIA Jetson", desc: "Edge AI" },
                { name: "Intel NUC", desc: "PC Industriel" },
                { name: "Coral TPU", desc: "Accélérateurs" },
                { name: "Raspberry Pi", desc: "IoT" },
                { name: "Caméras IP", desc: "Intégration" }
            ]
        }
    ];

    // Timeline Scroll Logic
    const timelineRef = useRef(null)
    const lastStepRef = useRef(null) // Ref for the last step
    const [scrollProgress, setScrollProgress] = useState(0)
    const [lineBottomOffset, setLineBottomOffset] = useState(0) // State to control line length

    // Measure last step height to stop line exactly at the dot
    useEffect(() => {
        const updateLineOffset = () => {
            if (lastStepRef.current) {
                const height = lastStepRef.current.offsetHeight
                // Stop at dot center (dot is 50px, center is 25px from top)
                // Bottom offset = Total Height - 25px
                setLineBottomOffset(height - 25)
            }
        }

        updateLineOffset()
        window.addEventListener('resize', updateLineOffset)
        return () => window.removeEventListener('resize', updateLineOffset)
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            if (!timelineRef.current) return

            const rect = timelineRef.current.getBoundingClientRect()
            const viewportHeight = window.innerHeight
            const totalHeight = rect.height

            const startOffset = viewportHeight * 0.7
            const endOffset = viewportHeight * 0.3

            const elementTop = rect.top

            const start = viewportHeight * 0.6
            const end = -totalHeight + (viewportHeight * 0.5)

            let progress = (start - rect.top) / (totalHeight - lineBottomOffset)

            if (progress < 0) progress = 0
            if (progress > 1) progress = 1

            setScrollProgress(progress * 100)
        }

        const handleScrollThrottled = () => requestAnimationFrame(handleScroll)

        window.addEventListener('scroll', handleScrollThrottled, { passive: true })
        handleScrollThrottled()

        return () => window.removeEventListener('scroll', handleScrollThrottled)
    }, [lineBottomOffset])

    const pipeline = [
        {
            number: "1",
            title: "Data Ingestion",
            desc: "Collecte et préparation des données",
            details: ["Data pipelines", "Quality checks", "Versioning", "Annotation tools"]
        },
        {
            number: "2",
            title: "Model Development",
            desc: "Entraînement et validation des modèles",
            details: ["Experiment tracking", "Hyperparameter tuning", "Model validation", "A/B testing"]
        },
        {
            number: "3",
            title: "Model Deployment",
            desc: "Mise en production sécurisée",
            details: ["CI/CD pipelines", "Container registry", "Staging environments", "Blue/green deployment"]
        },
        {
            number: "4",
            title: "Monitoring & Governance",
            desc: "Surveillance et gouvernance continue",
            details: ["Performance monitoring", "Drift detection", "Audit trails", "Compliance reporting"]
        }
    ];

    return (
        <>
            <Navbar />
            <div className="expertise-page">
                {/* Hero */}
                <div className="expertise-hero container reveal-on-scroll">
                    <h1 className="page-title">{t('expertise_page_title')}</h1>
                    <p className="page-subtitle">{t('expertise_page_subtitle')}</p>
                    <div className="expertise-tags">
                        <span>{t('hero_badge_onprem')}</span>
                        <span>MLOps</span>
                        <span>{t('hero_badge_edge')}</span>
                    </div>
                </div>

                {/* Tech Stack */}
                <div className="container section-spacer">
                    <h2 className="section-title text-center reveal-on-scroll">{t('expertise_stack_title')}</h2>
                    <p className="section-subtitle text-center reveal-on-scroll delay-100">{t('expertise_stack_subtitle')}</p>

                    <div className="tech-stack-split">
                        {/* Left Column (Indices 0, 2, 4...) */}
                        <div className="tech-column">
                            {stack.filter((_, i) => i % 2 === 0).map((cat, i) => (
                                <TechCard key={`left-${i}`} category={cat.category} items={cat.items} icon={cat.icon} />
                            ))}
                        </div>

                        {/* Right Column (Indices 1, 3, 5...) */}
                        <div className="tech-column">
                            {stack.filter((_, i) => i % 2 !== 0).map((cat, i) => (
                                <TechCard key={`right-${i}`} category={cat.category} items={cat.items} icon={cat.icon} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* MLOps Pipeline */}
                <div className="container section-spacer">
                    <h2 className="section-title text-center reveal-on-scroll">{t('expertise_mlops_title')}</h2>
                    <p className="section-subtitle text-center reveal-on-scroll delay-100">{t('expertise_mlops_subtitle')}</p>

                    <div className="pipeline-container" ref={timelineRef}>
                        {/* Static Line Background */}
                        <div
                            className="pipeline-line-bg"
                            style={{ bottom: `${lineBottomOffset}px` }}
                        ></div>

                        {/* Animated Line Fill */}
                        <div
                            className="pipeline-line-fill"
                            style={{
                                height: `${scrollProgress}%`,
                                maxHeight: `calc(100% - ${lineBottomOffset}px)` /* Prevent fill overflow */
                            }}
                        ></div>

                        {pipeline.map((step, i) => (
                            <PipelineStepWithRef
                                key={i}
                                ref={i === pipeline.length - 1 ? lastStepRef : null}
                                {...step}
                                isActive={scrollProgress >= ((i / (pipeline.length - 1)) * 100) - 5}
                            />
                        ))}
                    </div>
                </div>

                {/* Security Section */}
                <div className="container section-spacer">
                    <h2 className="section-title text-center reveal-on-scroll">{t('expertise_security_title')}</h2>
                    <p className="section-subtitle text-center reveal-on-scroll delay-100">{t('expertise_security_subtitle')}</p>

                    <div className="security-grid reveal-on-scroll delay-200">
                        <div className="security-card liquid-glass">
                            <div className="shimmer-layer"></div>
                            <Lock size={32} className="sec-icon" />
                            <h3>{t('expertise_sec_encryption_title')}</h3>
                            <p>{t('expertise_sec_encryption_desc')}</p>
                            <ul>
                                <li>TLS 1.3</li>
                                <li>AES-256</li>
                                <li>Key rotation</li>
                                <li>HSM integration</li>
                            </ul>
                        </div>
                        <div className="security-card liquid-glass">
                            <div className="shimmer-layer"></div>
                            <Shield size={32} className="sec-icon" />
                            <h3>{t('expertise_sec_zerotrust_title')}</h3>
                            <p>{t('expertise_sec_zerotrust_desc')}</p>
                            <ul>
                                <li>mTLS</li>
                                <li>RBAC</li>
                                <li>Network policies</li>
                                <li>Identity verification</li>
                            </ul>
                        </div>
                        <div className="security-card liquid-glass">
                            <div className="shimmer-layer"></div>
                            <Activity size={32} className="sec-icon" />
                            <h3>{t('expertise_sec_audit_title')}</h3>
                            <p>{t('expertise_sec_audit_desc')}</p>
                            <ul>
                                <li>Audit logs</li>
                                <li>GDPR compliance</li>
                                <li>ISO 27001</li>
                                <li>SOC 2</li>
                            </ul>
                        </div>
                        <div className="security-card liquid-glass">
                            <div className="shimmer-layer"></div>
                            <Layers size={32} className="sec-icon" />
                            <h3>{t('expertise_sec_isolation_title')}</h3>
                            <p>{t('expertise_sec_isolation_desc')}</p>
                            <ul>
                                <li>Namespace isolation</li>
                                <li>Network segmentation</li>
                                <li>Resource quotas</li>
                                <li>Security contexts</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Certifications */}
                <div className="container section-spacer text-center">
                    <div className="certifications-box liquid-glass reveal-on-scroll">
                        <div className="shimmer-layer"></div>
                        <h3>{t('expertise_certs_title')}</h3>
                        <div className="cert-grid">
                            <div className="cert-item">
                                <span className="cert-name">ISO 27001</span>
                                <span className="cert-desc">Sécurité de l'information</span>
                            </div>
                            <div className="cert-item">
                                <span className="cert-name">SOC 2</span>
                                <span className="cert-desc">Contrôles de sécurité</span>
                            </div>
                            <div className="cert-item">
                                <span className="cert-name">GDPR</span>
                                <span className="cert-desc">Protection des données</span>
                            </div>
                            <div className="cert-item">
                                <span className="cert-name">SecNumCloud</span>
                                <span className="cert-desc">Cloud de confiance</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="container section-spacer cta-section text-center reveal-on-scroll">
                    <h2>{t('expertise_cta_title')}</h2>
                    <p>{t('expertise_cta_desc')}</p>
                    <Link to="/contact" className="btn btn-primary">{t('expertise_cta_btn')}</Link>
                </div>
            </div>
            <Footer />
        </>
    )
}

function BrainIcon() {
    return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 3 3 0 0 0 .531 5.401.5.5 0 0 1-.354.913A5 5 0 0 0 4.5 7.07 5 5 0 0 1 12 5Z" /><path d="M12 5a3 3 0 1 1 5.997.142 4 4 0 0 1 2.526 5.77 3 3 0 0 1-.531 5.401.5.5 0 0 0 .354.913A5 5 0 0 1 19.5 7.07 5 5 0 0 0 12 5Z" /><path d="M12 5a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3 3 3 0 0 0 3-3V8a3 3 0 0 0-3-3Z" /><path d="M12 13v9" /><path d="M12 16h8" /><path d="M12 16H4" /></svg>
}

export default ExpertisePage
