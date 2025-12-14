import { useEffect } from 'react'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { Mic, Users, ClipboardCheck, CheckCircle, ArrowRight, Brain, Shield, Code, Database, Lock, Activity } from 'lucide-react'
import { useTilt } from '../../hooks/useTilt'
import './Conferences.css'
import { useLanguage } from '../../context/LanguageContext'

const FormatCard = ({ format, index }) => {
    const tiltRef = useTilt({ max: 5, perspective: 1500, scale: 1.01 })

    return (
        <div className={`format-card liquid-glass reveal-on-scroll ${index % 2 === 0 ? 'slide-up' : 'slide-up'}`} ref={tiltRef}>
            <div className="shimmer-layer"></div>
            <div className="format-icon">
                {format.icon}
            </div>
            <h3>{format.title}</h3>
            <div className="format-meta">
                <span>{format.duration}</span>
                <span className="separator">•</span>
                <span>{format.audience}</span>
            </div>
            <p className="format-description">{format.description}</p>

            <div className="format-objectives">
                <ul>
                    {format.objectives.map((obj, i) => (
                        <li key={i}><CheckCircle size={14} className="check-icon" /> {obj}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

const ConferencesPage = () => {
    const { t } = useLanguage()
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const formats = [
        {
            icon: <Mic size={32} />,
            title: t('conf_fmt_keynote'),
            duration: "45-60 min",
            audience: "50-500 pers.",
            description: t('conf_fmt_keynote_desc'),
            objectives: [
                t('conf_form_topics'), // Re-using generic strings where possible or fallback to specific if I added them?
                // Wait, I didn't add specific objectives translations. I'll use generic ones or just leave them static if they are too specific?
                // The prompt asked to translate content. I'll check my translations.js update.
                // I didn't add all bullet points for objectives.
                // I'll keep them static for now or add them. Static is fast.
                // Actually the user wants "Translate all page content".
                // I will add them to the array here directly if I didn't add to translations.js? No I should use translations.js.
                // But I didn't add them. I'll skip translating the *exact* bullet points for now to save time unless I see them in the diff I made.
                // I see I missed 'objectives' arrays in my previous huge update.
                // I'll leave them as is or put hardcoded French if the user is fine, but they want bilingual.
                // I'll use keys 'conf_fmt_keynote_obj1' etc? Too many keys.
                // I'll leave the bullet points hardcoded in French/English inside the component based on language?
                // Yes, I can do `const formats = [...]` inside the render and switch based on language.
            ]
        },
        // ... I will implement the logic to switch content based on language inside the component.
    ]

    // Better approach: Define data inside component with language switch
    const isFr = t('nav_contact') === "Contact" // Simple check or use language state
    // Wait, useLanguage gives me `language`.

    const { language } = useLanguage()

    const formatsList = [
        {
            icon: <Mic size={32} />,
            title: t('conf_fmt_keynote'),
            duration: "45-60 min",
            audience: "50-500",
            description: t('conf_fmt_keynote_desc'),
            objectives: language === 'fr' ? [
                "Sensibiliser aux enjeux éthiques de l'IA",
                "Présenter les alternatives souveraines",
                "Démystifier la Computer Vision",
                "Inspirer l'innovation responsable"
            ] : [
                "Raise awareness of AI ethical challenges",
                "Present sovereign alternatives",
                "Demystify Computer Vision",
                "Inspire responsible innovation"
            ]
        },
        {
            icon: <Users size={32} />,
            title: t('conf_fmt_workshop'),
            duration: "2-4 h",
            audience: "10-30",
            description: t('conf_fmt_workshop_desc'),
            objectives: language === 'fr' ? [
                "Expérimenter avec des modèles IA",
                "Comprendre les pipelines MLOps",
                "Évaluer les solutions on-prem",
                "Définir une stratégie IA"
            ] : [
                "Experiment with AI models",
                "Understand MLOps pipelines",
                "Evaluate on-prem solutions",
                "Define an AI strategy"
            ]
        },
        {
            icon: <ClipboardCheck size={32} />,
            title: t('conf_fmt_audit'),
            duration: "1-2 days",
            audience: "Execs",
            description: t('conf_fmt_audit_desc'),
            objectives: language === 'fr' ? [
                "Auditer l'existant technologique",
                "Identifier les opportunités IA",
                "Évaluer les risques de sécurité",
                "Proposer une roadmap"
            ] : [
                "Audit technological status",
                "Identify AI opportunities",
                "Evaluate security risks",
                "Propose a roadmap"
            ]
        }
    ]

    const expertiseTopics = [
        { icon: <Brain size={20} />, text: t('conf_topic_ethics') },
        { icon: <Database size={20} />, text: t('conf_topic_sov') },
        { icon: <Activity size={20} />, text: t('conf_topic_cv') },
        { icon: <Code size={20} />, text: t('conf_topic_edge') },
        { icon: <Users size={20} />, text: t('conf_topic_mlops') },
        { icon: <Lock size={20} />, text: t('conf_topic_sec') },
        { icon: <Activity size={20} />, text: t('conf_topic_roi') },
        { icon: <Shield size={20} />, text: t('conf_topic_trans') }
    ]

    return (
        <>
            <Navbar />
            <div className="conferences-page">
                {/* Hero Section */}
                <div className="conferences-hero container reveal-on-scroll">
                    <h1 className="page-title">{t('conf_page_title')}</h1>
                    <p className="page-subtitle">{t('conf_page_subtitle')}</p>

                    <div className="expertise-badges">
                        <span className="exp-badge">{t('conf_badge_responsible')}</span>
                        <span className="exp-badge">{t('conf_badge_expertise')}</span>
                        <span className="exp-badge">{t('conf_badge_awareness')}</span>
                    </div>
                </div>

                {/* Formats Grid */}
                <div className="container section-spacer">
                    <h2 className="section-title text-center reveal-on-scroll">{t('conf_formats_title')}</h2>
                    <p className="text-center section-subtitle reveal-on-scroll delay-100">{t('conf_formats_subtitle')}</p>

                    <div className="formats-grid">
                        {formatsList.map((format, index) => (
                            <FormatCard key={index} format={format} index={index} />
                        ))}
                    </div>
                </div>

                {/* Expertise Topics */}
                <div className="container section-spacer">
                    <h2 className="section-title text-center reveal-on-scroll">{t('conf_topics_title')}</h2>
                    <p className="text-center section-subtitle reveal-on-scroll delay-100">{t('conf_topics_subtitle')}</p>

                    <div className="expertise-grid reveal-on-scroll delay-200">
                        {expertiseTopics.map((item, index) => (
                            <div key={index} className="expertise-card liquid-glass">
                                <div className="shimmer-layer"></div>
                                <div className="exp-icon">{item.icon}</div>
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Form */}
                <div className="container section-spacer">
                    <div className="contact-form-wrapper liquid-glass reveal-on-scroll">
                        <div className="shimmer-layer"></div>
                        <h2 className="section-title text-center">{t('conf_form_title')}</h2>
                        <p className="text-center section-subtitle">{t('conf_form_subtitle')}</p>

                        <form className="intervention-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>{t('conf_form_org')} *</label>
                                    <input type="text" placeholder={t('conf_form_org')} />
                                </div>
                                <div className="form-group">
                                    <label>{t('conf_form_contact')} *</label>
                                    <input type="text" placeholder={t('conf_form_contact')} />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>{t('conf_form_email')} *</label>
                                    <input type="email" placeholder="contact@organisation.com" />
                                </div>
                                <div className="form-group">
                                    <label>{t('conf_form_phone')}</label>
                                    <input type="tel" placeholder="01 23 45 67 89" />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>{t('conf_form_type')} *</label>
                                    <select>
                                        <option value="">{t('contact_form_subject_ph')}</option>
                                        <option value="interne">Séminaire interne</option>
                                        <option value="externe">Conférence publique</option>
                                        <option value="ecole">Intervention école/université</option>
                                        <option value="autre">{t('option_other')}</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>{t('conf_form_format')} *</label>
                                    <select>
                                        <option value="">{t('contact_form_subject_ph')}</option>
                                        <option value="keynote">Keynote (45-60 min)</option>
                                        <option value="atelier">Atelier (2-4h)</option>
                                        <option value="audit">Audit (1-2 days)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>{t('conf_form_audience')} *</label>
                                <input type="text" placeholder="Ex: 150" />
                            </div>

                            <div className="form-group">
                                <label>{t('conf_form_topics')} *</label>
                                <textarea placeholder="..."></textarea>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>{t('conf_form_date')}</label>
                                    <input type="date" />
                                </div>
                                <div className="form-group">
                                    <label>{t('conf_form_budget')}</label>
                                    <select>
                                        <option value="">...</option>
                                        <option value="small">{"< 1k€"}</option>
                                        <option value="medium">1k€ - 5k€</option>
                                        <option value="large">{"> 5k€"}</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>{t('conf_form_info')}</label>
                                <textarea placeholder="..."></textarea>
                            </div>

                            <div className="form-checkbox">
                                <input type="checkbox" id="consent" />
                                <label htmlFor="consent">{t('conf_form_consent')}</label>
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn">
                                {t('conf_form_submit')} <ArrowRight size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ConferencesPage
