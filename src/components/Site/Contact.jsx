import { Link } from 'react-router-dom'
import './Contact.css'
import { useLanguage } from '../../context/LanguageContext'

const Contact = () => {
    const { t } = useLanguage()
    return (
        <section className="contact" id="contact">
            <div className="container contact-container liquid-glass reveal-on-scroll">
                <div className="shimmer-layer"></div>
                <div className="contact-text">
                    <h2 className="section-title">{t('contact_home_title')}</h2>
                    <p>{t('contact_home_subtitle')}</p>

                    <div className="contact-info">
                        <h3>{t('contact_home_expert_title')}</h3>
                        <p>{t('contact_home_expert_desc')}</p>
                        <Link to="/contact" className="btn btn-secondary" style={{ marginTop: '1rem' }}>{t('contact_home_expert_btn')}</Link>
                    </div>
                </div>

                <form className="contact-form">
                    <div className="form-group">
                        <label htmlFor="name">{t('contact_home_name')} *</label>
                        <input type="text" id="name" placeholder={t('contact_home_name_ph')} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">{t('contact_home_email')} *</label>
                        <input type="email" id="email" placeholder={t('contact_home_email_ph')} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">{t('contact_home_message')} *</label>
                        <textarea id="message" rows="5" placeholder={t('contact_home_message_ph')} required></textarea>
                    </div>
                    <div className="form-group checkbox-group">
                        <input type="checkbox" id="consent" required />
                        <label htmlFor="consent">{t('contact_home_consent')} *</label>
                    </div>
                    <button type="submit" className="btn btn-primary full-width">{t('contact_home_submit')}</button>
                </form>
            </div>

            <div className="container cta-section text-center">
                <h2>{t('contact_home_cta_title')}</h2>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: '2rem' }}>{t('contact_home_cta_btn')}</Link>
            </div>
        </section>
    )
}

export default Contact
