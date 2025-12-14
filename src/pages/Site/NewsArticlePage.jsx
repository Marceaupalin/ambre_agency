import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { ArrowLeft, Clock, Tag } from 'lucide-react'
import { useData } from '../../contexts/DataContext'
import './NewsArticlePage.css'
import { useLanguage } from '../../context/LanguageContext'

const NewsArticlePage = () => {
    const { id } = useParams()
    const { offers } = useData()
    // Find article (converting id to string for comparison just in case, though Firestore IDs are strings)
    const article = offers.find(o => o.id === id)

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

    // Determine author and date
    const author = article.author || (language === 'fr' ? 'Équipe HORAMA' : 'HORAMA Team');
    const displayDate = article.publishDate ? new Date(article.publishDate).toLocaleDateString() : article.date;

    return (
        <>
            <Navbar />
            <div className="article-page">
                {/* Header Image */}
                <div className="article-hero">
                    <div className="article-hero-overlay"></div>
                    <img src={article.image || 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=1200&q=80'} alt={article.title} className="article-hero-img" />
                    <div className="container article-hero-content reveal-on-scroll">
                        <Link to="/news" className="back-link">
                            <ArrowLeft size={16} /> {t('job_back')}
                        </Link>
                        <div className="article-tag-hero">
                            <Tag size={14} /> {article.category || 'News'}
                        </div>
                        <h1 className="article-title">{article.title}</h1>
                        <div className="article-meta-hero">
                            <span className="meta-item"><Clock size={16} /> {displayDate}</span>
                            <span className="meta-separator">•</span>
                            <span className="meta-item">{author}</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="container article-body-wrapper reveal-on-scroll delay-100">
                    <div className="article-main-column">
                        {/* Render HTML content safely */}
                        <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content || '<p>Contenu non disponible.</p>' }}></div>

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
