import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { ArrowLeft, MapPin, Clock, Briefcase, CheckCircle, Mail, X } from 'lucide-react'
import { jobs } from '../../data/jobs'
import './JobDetails.css'
import { useLanguage } from '../../context/LanguageContext'

const JobDetails = () => {
    const { id } = useParams()
    const job = jobs.find(j => j.id === parseInt(id))
    const [modalOpen, setModalOpen] = useState(false)
    const { t, language } = useLanguage()

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!job) {
        return (
            <>
                <Navbar />
                <div className="job-not-found container">
                    <h2>{t('job_not_found')}</h2>
                    <Link to="/news" className="btn btn-secondary">{t('job_back_careers')}</Link>
                </div>
                <Footer />
            </>
        )
    }

    return (
        <>
            <Navbar />


            {/* Modal de candidature */}
            {modalOpen && (
                <div className="apply-modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="apply-modal liquid-glass" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setModalOpen(false)}>
                            <X size={24} />
                        </button>

                        <div className="modal-header">
                            <h2>{t('job_apply_btn')}</h2>
                            <p className="job-title-modal">{job.title}</p>
                        </div>

                        <form className="apply-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>{t('contact_form_firstname')}</label>
                                    <input
                                        type="text"
                                        placeholder={t('contact_form_firstname_ph')}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>{t('contact_form_lastname')}</label>
                                    <input
                                        type="text"
                                        placeholder={t('contact_form_lastname_ph')}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>{t('contact_home_email')}</label>
                                <input
                                    type="email"
                                    placeholder={t('contact_home_email_ph')}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>{t('contact_form_phone')}</label>
                                <input
                                    type="tel"
                                    placeholder="+33 6 12 34 56 78"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group file-upload-group">
                                    <label>{language === 'fr' ? 'CV (PDF)' : 'Resume (PDF)'} *</label>
                                    <div className="file-upload-wrapper">
                                        <input
                                            type="file"
                                            id="cv-upload"
                                            accept=".pdf"
                                            required
                                        />
                                        <label htmlFor="cv-upload" className="file-upload-label">
                                            <span className="file-icon">📄</span>
                                            <span className="file-text">{language === 'fr' ? 'Choisir un fichier' : 'Choose file'}</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="form-group file-upload-group">
                                    <label>{language === 'fr' ? 'Lettre de motivation (PDF)' : 'Cover Letter (PDF)'}</label>
                                    <div className="file-upload-wrapper">
                                        <input
                                            type="file"
                                            id="cover-letter-upload"
                                            accept=".pdf"
                                        />
                                        <label htmlFor="cover-letter-upload" className="file-upload-label">
                                            <span className="file-icon">📄</span>
                                            <span className="file-text">{language === 'fr' ? 'Choisir un fichier' : 'Choose file'}</span>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>{t('contact_form_message')}</label>
                                <textarea
                                    placeholder={language === 'fr' ? 'Parlez-nous de votre motivation et de votre expérience...' : 'Tell us about your motivation and experience...'}
                                    rows="5"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary btn-full">
                                <Mail size={18} style={{ marginRight: '8px' }} />
                                {t('conf_form_submit')}
                            </button>
                        </form>
                    </div>
                </div>
            )}


            <div className="job-details-page">
                <div className="container job-details-container">
                    <Link to="/news#carrieres" className="back-link">
                        <ArrowLeft size={16} /> {t('job_back')}
                    </Link>

                    <div className="job-header-hero">
                        <h1 className="job-title">{job.title}</h1>
                        <div className="job-meta-hero">
                            <span className="meta-item"><Briefcase size={18} /> {job.type}</span>
                            <span className="meta-separator">•</span>
                            <span className="meta-item"><MapPin size={18} /> {job.location}</span>
                            <span className="meta-separator">•</span>
                            <span className="meta-item"><Clock size={18} /> {job.postedAt}</span>
                        </div>
                    </div>

                    <div className="job-content-grid">
                        <div className="job-main-content">
                            <div className="content-section">
                                <h2>{t('job_desc_title')}</h2>
                                <p>{job.description}</p>
                            </div>

                            <div className="content-section">
                                <h2>Profil recherché</h2>
                                <ul>
                                    {/* Fallback to static requirements if not in data */}
                                    <li>Passionné par la Computer Vision</li>
                                    <li>Expérience en Python et C++</li>
                                    <li>Connaissance des frameworks Deep Learning (PyTorch, TensorFlow)</li>
                                    <li>Autonome et rigoureux</li>
                                </ul>
                            </div>
                        </div>

                        <div className="job-apply-sidebar">
                            <div className="apply-card liquid-glass">
                                <h3>{t('job_interested')}</h3>
                                <div className="job-skills-list">
                                    {job.skills.map((skill, i) => (
                                        <span key={i} className="skill-badge">{skill}</span>
                                    ))}
                                </div>
                                <button onClick={() => setModalOpen(true)} className="btn btn-primary btn-full">
                                    <Mail size={18} style={{ marginRight: '8px' }} /> {t('job_apply_btn')}
                                </button>
                                <p className="apply-note">Reference: JOB-{job.id}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default JobDetails
