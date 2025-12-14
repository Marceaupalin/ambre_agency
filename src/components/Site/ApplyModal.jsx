import { useState, useRef } from 'react'
import { X, Upload, CheckCircle, Loader } from 'lucide-react'
import './ApplyModal.css'

const ApplyModal = ({ job, onClose }) => {
    const [step, setStep] = useState('form') // form, submitting, success
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        linkedin: '',
        message: '',
        cv: null,
        coverLetter: null
    })

    const cvInputRef = useRef(null)
    const letterInputRef = useRef(null)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleFileChange = (e, field) => {
        const file = e.target.files[0]
        if (file) {
            setFormData(prev => ({ ...prev, [field]: file }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStep('submitting')

        // Simulate API call
        // In the future, this FormData will be sent to your CRM/ATS endpoint
        const payload = new FormData()
        payload.append('jobId', job.id)
        payload.append('jobTitle', job.title)
        payload.append('firstName', formData.firstName)
        payload.append('lastName', formData.lastName)
        payload.append('email', formData.email)
        payload.append('phone', formData.phone)
        payload.append('linkedin', formData.linkedin)
        payload.append('message', formData.message)
        if (formData.cv) payload.append('cv', formData.cv)
        if (formData.coverLetter) payload.append('coverLetter', formData.coverLetter)

        console.log("Submitting Application:", Object.fromEntries(payload))

        // Fake network delay
        setTimeout(() => {
            setStep('success')
        }, 1500)
    }

    if (step === 'success') {
        return (
            <div className="modal-overlay">
                <div className="modal-content liquid-glass success-state">
                    <button className="modal-close" onClick={onClose}><X size={24} /></button>
                    <CheckCircle size={64} className="success-icon" />
                    <h2>Candidature envoyée !</h2>
                    <p>Merci pour votre intérêt pour HORAMA. Notre équipe RH va étudier votre profil et reviendra vers vous sous 48h.</p>
                    <button className="btn btn-primary" onClick={onClose}>Fermer</button>
                </div>
            </div>
        )
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content liquid-glass">
                <button className="modal-close" onClick={onClose}><X size={24} /></button>

                <div className="modal-header">
                    <h2>Postuler pour <span className="text-gradient">{job.title}</span></h2>
                    <p>Complétez ce formulaire pour rejoindre l'équipe.</p>
                </div>

                <form onSubmit={handleSubmit} className="apply-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Prénom *</label>
                            <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} placeholder="Thomas" />
                        </div>
                        <div className="form-group">
                            <label>Nom *</label>
                            <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} placeholder="Anderson" />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Email *</label>
                            <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="thomas@matrix.com" />
                        </div>
                        <div className="form-group">
                            <label>Téléphone</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="06 12 34 56 78" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Profil LinkedIn</label>
                        <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." />
                    </div>

                    <div className="form-row file-row">
                        <div className="form-group file-group" onClick={() => cvInputRef.current.click()}>
                            <label>CV (PDF) *</label>
                            <div className={`file-drop-zone ${formData.cv ? 'filled' : ''}`}>
                                <Upload size={20} />
                                <span>{formData.cv ? formData.cv.name : "Glisser ou cliquer pour ajouter"}</span>
                            </div>
                            <input type="file" ref={cvInputRef} required accept=".pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'cv')} hidden />
                        </div>

                        <div className="form-group file-group" onClick={() => letterInputRef.current.click()}>
                            <label>Lettre de motivation (Optionnel)</label>
                            <div className={`file-drop-zone ${formData.coverLetter ? 'filled' : ''}`}>
                                <Upload size={20} />
                                <span>{formData.coverLetter ? formData.coverLetter.name : "Glisser ou cliquer pour ajouter"}</span>
                            </div>
                            <input type="file" ref={letterInputRef} accept=".pdf,.doc,.docx" onChange={(e) => handleFileChange(e, 'coverLetter')} hidden />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Message (Optionnel)</label>
                        <textarea name="message" rows="3" value={formData.message} onChange={handleChange} placeholder="Un petit mot pour l'équipe..."></textarea>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn btn-text" onClick={onClose}>Annuler</button>
                        <button type="submit" className="btn btn-primary" disabled={step === 'submitting'}>
                            {step === 'submitting' ? <><Loader size={18} className="spin" /> Envoi...</> : "Envoyer ma candidature"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ApplyModal
