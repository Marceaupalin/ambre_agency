import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { ArrowLeft, Clock, Tag, Share2 } from 'lucide-react'
import { articles } from '../../data/articles'
import './NewsArticlePage.css'
import { useLanguage } from '../../context/LanguageContext'

const NewsArticlePage = () => {
    const { id } = useParams()
    const article = articles.find(a => a.id === parseInt(id))
    const { t, language } = useLanguage()

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!article) {
        return (
            <>
                <Navbar />
                <div className="article-not-found">
                    <h1>{t('article_not_found')}</h1>
                    <Link to="/news" className="btn btn-primary">{t('article_back_news')}</Link>
                </div>
                <Footer />
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div className="article-page">
                {/* Header Image */}
                <div className="article-hero">
                    <div className="article-hero-overlay"></div>
                    <img src={article.image} alt={article.title} className="article-hero-img" />
                    <div className="container article-hero-content reveal-on-scroll">
                        <Link to="/news" className="back-link">
                            <ArrowLeft size={16} /> {t('job_back')}
                        </Link>
                        <div className="article-tag-hero">
                            <Tag size={14} /> {article.tag}
                        </div>
                        <h1 className="article-title">{article.title}</h1>
                        <div className="article-meta-hero">
                            <span className="meta-item"><Clock size={16} /> {article.date}</span>
                            <span className="meta-separator">•</span>
                            <span className="meta-item">{language === 'fr' ? 'Par Équipe HORAMA' : 'By HORAMA Team'}</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="container article-body-wrapper reveal-on-scroll delay-100">
                    <div className="article-main-column">
                        <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }}></div>

                        <div className="article-footer-actions">
                            <Link to="/news" className="btn btn-secondary">
                                <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} /> {t('article_view_all')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default NewsArticlePage
