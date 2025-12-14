import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo-horizontal.png'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useLanguage } from '../../context/LanguageContext'
import './Navbar.css'

const Navbar = () => {
    useScrollReveal()
    const { language, toggleLanguage, t } = useLanguage()
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navbarClasses = scrolled
        ? 'navbar liquid-glass scrolled'
        : (isHome ? 'navbar' : 'navbar liquid-glass')

    const isActive = (path) => {
        return location.pathname === path ? 'active' : ''
    }

    return (
        <>
            {/* Floating Language Switcher */}
            <button
                onClick={toggleLanguage}
                className="floating-lang-switcher reveal-on-scroll"
                aria-label="Switch language"
            >
                <img
                    src={language === 'fr' ? "https://flagcdn.com/w80/us.png" : "https://flagcdn.com/w80/fr.png"}
                    alt={language === 'fr' ? "Switch to English" : "Passer en Français"}
                />
            </button>

            <nav className={navbarClasses}>
                <div className="shimmer-layer"></div>
                <div className="container navbar-content">
                    <Link
                        to="/"
                        className="logo"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <img src={logo} alt="Horama" className="logo-img" />
                    </Link>
                    <div className="nav-links">
                        <Link to="/expertise" className={isActive('/expertise')}>{t('nav_expertise')}</Link>
                        <Link to="/services" className={isActive('/services')}>{t('nav_services')}</Link>
                        <Link to="/conferences" className={isActive('/conferences')}>{t('nav_conferences')}</Link>
                        <Link to="/news" className={isActive('/news')}>{t('nav_news')}</Link>
                        <Link to="/contact" className="btn btn-primary btn-sm">{t('nav_contact')}</Link>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar
