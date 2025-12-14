import { Shield } from 'lucide-react'
import './About.css'
import { useLanguage } from '../../context/LanguageContext'

const About = () => {
    const { t } = useLanguage()
    return (
        <section className="about section-padding" id="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text reveal-on-scroll">
                        <h2 className="section-title text-left">{t('about_title')}</h2>
                        <h3 className="about-subtitle">{t('about_subtitle')}</h3>
                        <p className="about-description">
                            {t('about_desc')}
                        </p>
                    </div>
                    <div className="about-visual glass">
                        <Shield size={64} className="about-icon" />
                        <h4>{t('about_visual_title')}</h4>
                        <p>{t('about_visual_desc')}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
