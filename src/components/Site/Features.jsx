import { useRef, useState, useEffect } from 'react'
import './Features.css'
import { Eye, ShieldCheck, FileText, Cpu, Server } from 'lucide-react'
import { useTilt } from '../../hooks/useTilt'
import { useLanguage } from '../../context/LanguageContext'

const FeatureCard = ({ service }) => {
    // Apply tilt to each individual card
    const tiltRef = useTilt({ max: 5, perspective: 1000, scale: 1.02 })
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsOpen(entry.isIntersecting)
            },
            {
                root: null,
                rootMargin: '-40% 0px -40% 0px', // Active when in the middle 20% of screen
                threshold: 0
            }
        )

        if (tiltRef.current) {
            observer.observe(tiltRef.current)
        }

        return () => observer.disconnect()
    }, [])

    // We still need to pass mouse events up if we want the spotlight effect from parent, 
    // BUT the spotlight effect relies on the parent Grid's mouse tracking which might conflict or be redundant.
    // However, the current implementation uses CSS variables set on the card by the PARENT. 
    // The useTilt applies transform to the card directly. They should compose fine.

    return (
        <div ref={tiltRef} className={`feature-card-wrapper ${isOpen ? 'is-open' : ''}`} style={{ transformStyle: 'preserve-3d', position: 'relative', height: '100%' }}>

            {/* 3D Stack Layer 1: Blurred Backdrop (Negative Z) */}
            <div style={{
                position: 'absolute',
                inset: '10px 10px -10px -10px',
                background: 'rgba(255,255,255,0.05)',
                filter: 'blur(20px)',
                borderRadius: '32px',
                transform: 'translateZ(-30px)',
                width: '100%',
                height: '100%'
            }}></div>

            {/* 3D Stack Layer 2: Main Glass Card (Zero Z -> animated) */}
            <div className="feature-card spotlight-card" style={{ transformStyle: 'preserve-3d', height: '100%', position: 'relative' }}>
                <div className="spotlight-overlay"></div>

                {/* Floating Icon (Positive Z) */}
                <div className="feature-icon" style={{
                    transform: 'translateZ(40px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                }}>
                    {service.icon}
                </div>

                {/* Content (Middle Z) */}
                <h3 className="feature-title" style={{ transform: 'translateZ(25px)' }}>{service.title}</h3>
                <p className="feature-description" style={{ transform: 'translateZ(20px)' }}>{service.description}</p>

                {/* Floating Tags (High Positive Z) */}
                <div className="service-tags" style={{
                    marginTop: 'auto',
                    paddingTop: '1.5rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    transform: 'translateZ(30px)'
                }}>
                    {service.tags.map((tag, i) => (
                        <span key={i} style={{
                            fontSize: '0.75rem',
                            padding: '0.3rem 0.8rem',
                            background: 'rgba(5, 34, 61, 0.05)',
                            color: 'var(--oxford-blue)',
                            borderRadius: '50px',
                            fontWeight: '600',
                            border: '1px solid rgba(5, 34, 61, 0.1)',
                            backdropFilter: 'blur(4px)'
                        }}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}

const Services = () => {
    const gridRef = useRef(null)
    const { t } = useLanguage()

    const handleMouseMove = (e) => {
        if (!gridRef.current) return

        const cards = gridRef.current.getElementsByClassName('feature-card')
        for (const card of cards) {
            const rect = card.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top

            card.style.setProperty('--mouse-x', `${x}px`)
            card.style.setProperty('--mouse-y', `${y}px`)
        }
    }

    const services = [
        {
            icon: <Eye size={36} strokeWidth={1.5} />,
            title: t('home_svc_det_title'),
            description: t('home_svc_det_desc'),
            tags: t('home_svc_det_tags').split(',')
        },
        {
            icon: <ShieldCheck size={36} strokeWidth={1.5} />,
            title: t('home_svc_ins_title'),
            description: t('home_svc_ins_desc'),
            tags: t('home_svc_ins_tags').split(',')
        },
        {
            icon: <FileText size={36} strokeWidth={1.5} />,
            title: t('home_svc_ocr_title'),
            description: t('home_svc_ocr_desc'),
            tags: t('home_svc_ocr_tags').split(',')
        },
        {
            icon: <Cpu size={36} strokeWidth={1.5} />,
            title: t('home_svc_edge_title'),
            description: t('home_svc_edge_desc'),
            tags: t('home_svc_edge_tags').split(',')
        },
        {
            icon: <Server size={36} strokeWidth={1.5} />,
            title: t('home_svc_mlops_title'),
            description: t('home_svc_mlops_desc'),
            tags: t('home_svc_mlops_tags').split(',')
        }
    ]

    return (
        <section className="features" id="services">
            <div className="container">
                <h2 className="section-title reveal-on-scroll">{t('home_services_title')}</h2>

                <div
                    className="features-grid reveal-on-scroll delay-200"
                    ref={gridRef}
                    onMouseMove={handleMouseMove}
                >
                    {services.map((service, index) => (
                        <FeatureCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
