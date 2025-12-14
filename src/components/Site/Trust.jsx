import baptisteImg from '../../assets/baptiste.png'
import { User, CheckCircle, Quote } from 'lucide-react'
import './Trust.css'
import { useLanguage } from '../../context/LanguageContext'

const Trust = () => {
    const { t } = useLanguage()

    return (
        <section className="trust section-padding">
            <div className="container">
                {/* Stats Section */}
                <div className="trust-stats reveal-on-scroll">
                    <h2 className="section-title text-center">{t('trust_title')}</h2>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3>{t('trust_stat1_title')}</h3>
                            <h4>{t('trust_stat1_sub')}</h4>
                            <p>{t('trust_stat1_desc')}</p>
                        </div>
                        <div className="stat-card">
                            <h3>{t('trust_stat2_title')}</h3>
                            <h4>{t('trust_stat2_sub')}</h4>
                            <p>{t('trust_stat2_desc')}</p>
                        </div>
                        <div className="stat-card">
                            <h3>{t('trust_stat3_title')}</h3>
                            <h4>{t('trust_stat3_sub')}</h4>
                            <p>{t('trust_stat3_desc')}</p>
                        </div>
                    </div>
                </div>

                <div className="section-divider"></div>

                {/* Founder Section */}
                <div className="founder-section">
                    <div className="founder-content">
                        <h2>Baptiste Huvelle</h2>
                        <h3>{t('founder_title')}</h3>
                        <p>
                            {t('founder_desc')}
                        </p>

                        <div className="founder-quote glass">
                            <Quote className="quote-icon" size={32} />
                            <h4>{t('founder_quote_title')}</h4>
                            <ul>
                                <li><CheckCircle size={18} color="var(--salmon)" /> {t('founder_quote_1')}</li>
                                <li><CheckCircle size={18} color="var(--salmon)" /> {t('founder_quote_2')}</li>
                                <li><CheckCircle size={18} color="var(--salmon)" /> {t('founder_quote_3')}</li>
                                <li><CheckCircle size={18} color="var(--salmon)" /> {t('founder_quote_4')}</li>
                            </ul>
                        </div>

                        <div className="founder-tags">
                            <span>Computer Vision</span>
                            <span>IA Souveraine</span>
                            <span>MLOps</span>
                        </div>
                    </div>
                    <div className="founder-image">
                        <img src={baptisteImg} alt="Baptiste Huvelle" className="founder-photo" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Trust
