import { Cpu, Layers, GraduationCap, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Verticals.css'
import { useLanguage } from '../../context/LanguageContext'

const Verticals = () => {
    useScrollReveal()
    const { t } = useLanguage()

    const verticals = [
        {
            icon: <Cpu size={40} />,
            title: t('verticals_arch_title'),
            description: t('verticals_arch_desc'),
            link: "/expertise"
        },
        {
            icon: <Layers size={40} />,
            title: t('verticals_stack_title'),
            description: t('verticals_stack_desc'),
            link: "/services"
        },
        {
            icon: <GraduationCap size={40} />,
            title: t('verticals_training_title'),
            description: t('verticals_training_desc'),
            link: "/contact"
        }
    ]

    return (
        <section className="verticals-section">
            <div className="container">
                <h2 className="section-title reveal-on-scroll">{t('verticals_title')}</h2>

                <div className="verticals-grid reveal-on-scroll delay-200">
                    {verticals.map((item, index) => (
                        <div key={index} className="vertical-card liquid-glass">
                            <div className="shimmer-layer"></div>

                            <div className="vertical-icon-wrapper">
                                {item.icon}
                            </div>

                            <h3>{item.title}</h3>
                            <p>{item.description}</p>

                            <Link to={item.link} className="vertical-link">
                                {t('verticals_link')} <ArrowRight size={16} />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Verticals
