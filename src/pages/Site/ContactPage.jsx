import { useEffect, useState, useRef } from 'react'
import Navbar from '../../components/Site/Navbar'
import Footer from '../../components/Site/Footer'
import { MapPin, Phone, Mail, Clock, ArrowRight, Upload, Calendar, MessageSquare } from 'lucide-react'
import '../../components/Site/Contact.css'
import './ContactPage.css'
import CalendlyWidget from '../../components/Site/CalendlyWidget'
import { useLanguage } from '../../context/LanguageContext'
import { useData } from '../../contexts/DataContext'

const ContactPage = () => {
    const { t } = useLanguage()
    const { addUser } = useData()

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [activeTab, setActiveTab] = useState('form') // 'form' | 'calendar'
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        company: '',
        subject: '',
        message: '',
        attachment: null
    })
    const fileInputRef = useRef(null)

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData(prev => ({ ...prev, [id]: value }))
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFormData(prev => ({ ...prev, attachment: file }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await addUser({
                name: `${formData.firstname} ${formData.lastname}`,
                email: formData.email,
                company: 'N/A',
                phone: '',
                status: 'contact',
                source: 'website_form',
                interactions: [
                    {
                        type: 'form',
                        date: new Date().toISOString(),
                        note: `Sujet: ${formData.subject}\nMessage: ${formData.message}`
                    }
                ]
            })
            alert(t('contact_form_success') || "Message envoyé avec succès !")
            setFormData({
                firstname: '',
                lastname: '',
                email: '',
                subject: '',
                message: '',
                attachment: null
            })
        } catch (error) {
            console.error("Error submitting form:", error)
            alert("Erreur lors de l'envoi.")
        }
    }

    return (
        <>
            <Navbar />
            <div className="contact-page">
                {/* Hero */}
                <div className="contact-hero container reveal-on-scroll">
                    <h1 className="page-title">{t('contact_page_title')}</h1>
                    <p className="page-subtitle">{t('contact_page_subtitle')}</p>
                </div>

                {/* Main Content */}
                <div className="container contact-wrapper">
                    <div className="contact-grid">

                        {/* Info Column */}
                        <div className="contact-info-col reveal-on-scroll">
                            <div className="info-card liquid-glass">
                                <div className="shimmer-layer"></div>
                                <h3>{t('contact_info_title')}</h3>

                                <div className="info-item">
                                    <div className="icon-box"><Mail size={24} /></div>
                                    <div>
                                        <h4>{t('contact_email')}</h4>
                                        <p>contact@horama.ai</p>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <div className="icon-box"><Phone size={24} /></div>
                                    <div>
                                        <h4>{t('contact_phone')}</h4>
                                        <p>+33 (0)1 23 45 67 89</p>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <div className="icon-box"><MapPin size={24} /></div>
                                    <div>
                                        <h4>{t('contact_location')}</h4>
                                        <p>Paris, France</p>
                                    </div>
                                </div>

                                <div className="info-item">
                                    <div className="icon-box"><Clock size={24} /></div>
                                    <div>
                                        <h4>{t('contact_hours')}</h4>
                                        <p>Lun-Ven 9h-18h CET</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="contact-form-col liquid-glass reveal-on-scroll delay-100">
                            <div className="shimmer-layer"></div>

                            <div className="contact-tabs">
                                <button
                                    className={`contact-tab ${activeTab === 'form' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('form')}
                                >
                                    <MessageSquare size={18} /> {t('contact_tab_message')}
                                </button>
                                <button
                                    className={`contact-tab ${activeTab === 'calendar' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('calendar')}
                                >
                                    <Calendar size={18} /> {t('contact_tab_calendar')}
                                </button>
                            </div>

                            {activeTab === 'form' ? (
                                <>
                                    <h2>{t('contact_form_title')}</h2>
                                    <form className="contact-page-form" onSubmit={handleSubmit}>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label htmlFor="firstname">{t('contact_form_firstname')} *</label>
                                                <input type="text" id="firstname" placeholder={t('contact_form_firstname_ph')} required value={formData.firstname} onChange={handleChange} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="lastname">{t('contact_form_lastname')} *</label>
                                                <input type="text" id="lastname" placeholder={t('contact_form_lastname_ph')} required value={formData.lastname} onChange={handleChange} />
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">{t('contact_form_email_pro')} *</label>
                                            <input type="email" id="email" placeholder={t('contact_form_email_pro_ph')} required value={formData.email} onChange={handleChange} />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="subject">{t('contact_form_subject')}</label>
                                            <select id="subject" value={formData.subject} onChange={handleChange}>
                                                <option value="">{t('contact_form_subject_ph')}</option>
                                                <option value="project">{t('option_project')}</option>
                                                <option value="demo">{t('option_demo')}</option>
                                                <option value="partnership">{t('option_partnership')}</option>
                                                <option value="recruitment">{t('option_recruitment')}</option>
                                                <option value="other">{t('option_other')}</option>
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="message">{t('contact_form_message')} *</label>
                                            <textarea id="message" rows="6" placeholder={t('contact_form_message_ph')} required value={formData.message} onChange={handleChange}></textarea>
                                        </div>

                                        <div className="form-group" onClick={() => fileInputRef.current.click()}>
                                            <label>{t('contact_form_attachment')}</label>
                                            <div className={`file-drop-zone ${formData.attachment ? 'filled' : ''}`}>
                                                <Upload size={20} />
                                                <span>{formData.attachment ? formData.attachment.name : t('contact_form_attachment_ph')}</span>
                                            </div>
                                            <input type="file" ref={fileInputRef} onChange={handleFileChange} hidden />
                                        </div>

                                        <div className="form-checkbox">
                                            <input type="checkbox" id="consent" required />
                                            <label htmlFor="consent">{t('contact_form_consent')}</label>
                                        </div>

                                        <button type="submit" className="btn btn-primary full-width">
                                            {t('contact_form_submit')} <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="calendly-wrapper">
                                    <h2>{t('contact_calendar_title')}</h2>
                                    <p className="calendly-subtitle">{t('contact_calendar_subtitle')}</p>
                                    <CalendlyWidget url="https://calendly.com/horama-tech/30min" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ContactPage
