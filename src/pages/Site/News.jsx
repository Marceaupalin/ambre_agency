import { useEffect, useState } from 'react'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { Clock, ArrowRight, Tag, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import './News.css'
import { useTilt } from '../../hooks/useTilt'
import { useData } from '../../contexts/DataContext'
// import { articles } from '../../data/articles' // Removed
import { useLanguage } from '../../context/LanguageContext'

const NewsCard = ({ article, className, delay }) => {
    // ... same NewsCard code ...
    const tiltRef = useTilt({ max: 3, perspective: 2000, scale: 1.01 })
    const { t } = useLanguage()

    return (
        <div
            ref={tiltRef}
            className={`news-card liquid-glass reveal-on-scroll ${className || ''} ${delay}`}
        >
            <div className="shimmer-layer"></div>
            <Link to={`/news/${article.id}`} className="news-image-wrapper">
                <img src={article.image || 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=800&q=80'} alt={article.title} className="news-image" />
                <div className="news-tag">
                    <Tag size={12} style={{ marginRight: '4px' }} />
                    {article.category || 'News'}
                </div>
            </Link>
            <div className="news-content">
                <div className="news-meta">
                    <Clock size={14} />
                    <span>{article.publishDate ? new Date(article.publishDate).toLocaleDateString() : article.date}</span>
                </div>
                <Link to={`/news/${article.id}`}><h3>{article.title}</h3></Link>
                <p>{article.excerpt || article.description}</p>
                <Link to={`/news/${article.id}`} className="read-more">
                    {t('verticals_link')} <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    )
}

// import { jobs } from '../../data/jobs' // Removed

// ... imports

const JobCard = ({ job }) => {
    // ... same JobCard code ...
    const { t } = useLanguage()
    return (
        <div className="job-card liquid-glass reveal-on-scroll">
            <div className="shimmer-layer"></div>
            <div className="job-header">
                <div className="job-main-info">
                    <h3>{job.title}</h3>
                    <div className="job-tags">
                        <span className="job-tag type">{job.type === 'internship' ? 'Stage' : 'CDI'}</span>
                        <span className="job-tag location">{job.location}</span>
                    </div>
                </div>
                <div className="job-date">
                    <Clock size={14} />
                    <span>{job.publishDate ? new Date(job.publishDate).toLocaleDateString() : job.postedAt}</span>
                </div>
            </div>

            <p className="job-desc">{job.description}</p>

            <div className="job-footer">
                <div className="job-skills">
                    {/* Handle both string arrays from static and newline-split strings from CMS */}
                    {Array.isArray(job.requirements)
                        ? job.requirements.slice(0, 4).map((skill, i) => <span key={i} className="skill-badge">{skill}</span>)
                        : (job.requirements ? job.requirements.split('\n').slice(0, 4).map((skill, i) => <span key={i} className="skill-badge">{skill}</span>) : null)
                    }
                </div>
                <Link to="/contact" className="btn btn-secondary btn-sm">
                    {t('job_contact') || 'Nous contacter'} <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    )
}

function News() {
    const { t } = useLanguage()
    const { offers } = useData()

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Derived state from Firestore data
    const sortedOffers = [...offers].sort((a, b) => new Date(b.publishDate || 0) - new Date(a.publishDate || 0));

    // Filter Articles
    const articles = sortedOffers.filter(o => o.type === 'article' && o.status === 'published').map(a => ({
        ...a,
        tag: a.category,
        date: a.publishDate ? new Date(a.publishDate).toLocaleDateString() : ''
    }));

    // Filter Jobs
    const jobs = sortedOffers.filter(o => (o.type === 'job' || o.type === 'internship') && o.status === 'published');



    // Helper to determine bento class
    const getBentoClass = (index) => {
        if (index === 0) return 'bento-featured' // Big span
        if (index === 1) return 'bento-side' // Side column (Next to featured)
        return 'bento-standard' // Standard 1x1 (Row 2+)
    }

    // State for pagination
    const [newsLimit, setNewsLimit] = useState(5)
    const [jobsLimit, setJobsLimit] = useState(2) // Start with 2 to show expansion with 3 items

    const toggleNews = () => {
        if (newsLimit >= articles.length) {
            setNewsLimit(5)
            // Optional: scroll back to top of news?
        } else {
            setNewsLimit(articles.length)
        }
    }

    const toggleJobs = () => {
        if (jobsLimit >= jobs.length) {
            setJobsLimit(2)
        } else {
            setJobsLimit(jobs.length)
        }
    }

    return (
        <>
            <Navbar />
            <div className="news-page">
                {/* Hero Section */}
                <div className="news-hero container reveal-on-scroll">
                    <h1 className="page-title">{t('news_page_title')}</h1>
                    <p className="page-subtitle">{t('news_page_subtitle')}</p>
                </div>

                {/* --- Section Actualités (Bento Grid) --- */}
                <div className="container section-spacer">
                    <h2 className="section-title text-center">{t('news_section_title')}</h2>

                    <div className="news-bento">
                        {articles.slice(0, newsLimit).map((article, index) => (
                            <NewsCard
                                key={article.id}
                                article={article}
                                className={getBentoClass(index)}
                                delay={`delay-${(index % 3) * 100}`}
                            />
                        ))}
                    </div>

                    {articles.length > 3 && (
                        <div className="text-center" style={{ marginTop: '3rem' }}>
                            <button onClick={toggleNews} className="btn btn-secondary btn-outline">
                                {newsLimit >= articles.length ? (
                                    <>{t('news_view_less')} <ChevronDown size={16} style={{ transform: 'rotate(180deg)' }} /></>
                                ) : (
                                    <>{t('news_view_more')} <ChevronDown size={16} /></>
                                )}
                            </button>
                        </div>
                    )}
                </div>

                {/* --- Section Offres --- */}
                <div className="container section-spacer" id="carrieres" style={{ marginTop: '8rem' }}>
                    <div className="careers-header align-center text-center reveal-on-scroll">
                        <h2 className="section-title">{t('careers_section_title')}</h2>
                        <p className="section-subtitle">{t('careers_section_subtitle')}</p>
                    </div>

                    <div className="jobs-grid">
                        {jobs.slice(0, jobsLimit).map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>

                    {jobs.length > 2 && (
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <button onClick={toggleJobs} className="btn btn-secondary btn-outline">
                                {jobsLimit >= jobs.length ? (
                                    <>{t('news_view_less')} <ChevronDown size={16} style={{ transform: 'rotate(180deg)' }} /></>
                                ) : (
                                    <>{t('careers_view_all')} <ChevronDown size={16} /></>
                                )}
                            </button>
                        </div>
                    )}

                    <div className="spontaneous-application liquid-glass text-center reveal-on-scroll delay-100">
                        <div className="shimmer-layer"></div>
                        <h3>{t('careers_spontaneous_title')}</h3>
                        <p>{t('careers_spontaneous_desc')}</p>
                        <Link to="/contact" className="btn btn-primary">{t('careers_spontaneous_btn')}</Link>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default News
