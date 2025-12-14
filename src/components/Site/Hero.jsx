import { Link } from 'react-router-dom'
import './Hero.css'
import { ArrowRight, CheckCircle, Shield, Database, Lock, Cpu, Activity } from 'lucide-react'
import { useTilt } from '../../hooks/useTilt'
import { useEffect, useRef } from 'react'
import HoramaEye from './HoramaEye'
import { useLanguage } from '../../context/LanguageContext'

const Hero = () => {
    const { t } = useLanguage()
    const tiltRef = useTilt({ max: 8, perspective: 1500, scale: 1.02 })
    const heroRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => {
            const hero = heroRef.current
            if (!hero) return
            const scrolled = window.scrollY

            // Select parallax elements
            const shapes = hero.querySelectorAll('.parallax-shape')

            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.1 // Different speeds
                const yPos = -(scrolled * speed)
                shape.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.05}deg)`
            })
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <section className="hero" id="home" ref={heroRef}>
            {/* Parallax Background Elements */}
            <div className="parallax-shape shape-1"></div>
            <div className="parallax-shape shape-2"></div>
            <div className="parallax-shape shape-3"></div>

            <div className="container hero-content">
                <div className="hero-text animate-fade-in reveal-on-scroll">

                    {/* Badges Row */}
                    <div className="hero-badges">
                        <span className="hero-badge"><Database size={14} /> {t('hero_badge_onprem')}</span>
                        <span className="hero-badge"><Cpu size={14} /> {t('hero_badge_edge')}</span>
                        <span className="hero-badge"><Shield size={14} /> {t('hero_badge_privacy')}</span>
                    </div>

                    <h1 className="hero-title">
                        {t('hero_title_1')} <br />
                        <span>{t('hero_title_2')}</span>
                    </h1>

                    <p className="hero-subtitle">
                        {t('hero_subtitle')}
                    </p>

                    <div className="hero-buttons">
                        <Link to="/contact" className="btn btn-primary">{t('hero_btn_expert')} <ArrowRight size={18} style={{ marginLeft: '8px' }} /></Link>
                        <Link to="/services" className="btn btn-secondary">{t('hero_btn_discover')}</Link>
                    </div>
                </div>

                {/* Visual Side - The Glass Stack */}
                <div className="hero-visual reveal-on-scroll delay-200">
                    <div className="hero-glass-stack" ref={tiltRef} style={{ transformStyle: 'preserve-3d' }}>

                        {/* Back Layer - Frosted Blur */}
                        <div style={{
                            position: 'absolute',
                            inset: '20px',
                            background: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(40px)',
                            borderRadius: '30px',
                            transform: 'translateZ(-40px) scale(0.9)',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
                        }}></div>

                        {/* Main Glass Card */}
                        <div className="glass-heavy" style={{
                            position: 'absolute',
                            inset: '0',
                            borderRadius: '30px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: 'translateZ(0)',
                            border: '1px solid rgba(255,255,255,0.4)'
                        }}>
                            <div className="shimmer-layer"></div>
                            <br />
                            <HoramaEye />

                            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                                <div style={{
                                    fontSize: '5rem',
                                    fontWeight: '800',
                                    color: 'var(--oxford-blue)',
                                    lineHeight: '1',
                                    marginBottom: '0.5rem',
                                    opacity: '0.1'
                                }}>100%</div>
                                <div style={{
                                    fontSize: '1rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.2em',
                                    color: 'var(--oxford-blue)',
                                    fontWeight: '700'
                                }}>Secure Vision</div>
                            </div>
                        </div>

                        {/* Floating Badge Element */}
                        <div className="glass-panel" style={{
                            position: 'absolute',
                            bottom: '40px',
                            right: '-30px',
                            padding: '1rem 1.5rem',
                            borderRadius: '16px',
                            transform: 'translateZ(60px)',
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'center',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                        }}>
                            <Activity size={20} color="var(--salmon)" />
                            <div>
                                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--color-text-secondary)', fontWeight: '600' }}>{t('hero_latency')}</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--oxford-blue)' }}>&lt; 15ms</div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
