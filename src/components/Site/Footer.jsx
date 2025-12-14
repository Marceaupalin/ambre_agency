import logoNew from '../../assets/logo-new.png'
import './Footer.css'
import { Link } from 'react-router-dom'
import { Linkedin, Mail, MapPin } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

const Footer = () => {
    const { t } = useLanguage()
    return (
        <footer className="footer liquid-glass">
            <div className="shimmer-layer"></div>
            <div className="container footer-content">

                {/* Brand Column */}
                <div className="footer-col brand-col">
                    <img src={logoNew} alt="Horama" className="footer-logo" />
                    <p className="footer-desc">
                        {t('footer_desc')}
                    </p>
                </div>

                {/* Navigation Column */}
                <div className="footer-col nav-col">
                    <h4>{t('footer_nav')}</h4>
                    <ul className="footer-links">
                        <li><Link to="/expertise">{t('nav_expertise')}</Link></li>
                        <li><Link to="/services">{t('nav_services')}</Link></li>
                        <li><Link to="/conferences">{t('nav_conferences')}</Link></li>
                        <li><Link to="/news">{t('nav_news')}</Link></li>
                    </ul>
                </div>

                {/* Contact Column */}
                <div className="footer-col contact-col">
                    <h4>{t('footer_contact')}</h4>
                    <div className="contact-item">
                        <Mail size={16} />
                        <a href="mailto:contact@horama.ai">contact@horama.ai</a>
                    </div>
                    <div className="contact-item">
                        <MapPin size={16} />
                        <span>Paris, France</span>
                    </div>
                    <div className="social-links">
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="container footer-legal">
                <p>&copy; 2025 {t('footer_rights')}</p>
                <div className="legal-links">
                    <Link to="/legal">{t('footer_legal')}</Link>
                    <Link to="/privacy">{t('footer_privacy')}</Link>
                    <Link to="/dashboard">Admin</Link>
                </div>
            </div>
        </footer>
    )
}

export default Footer
