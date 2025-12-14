import { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { useSearchParams } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, FileText, Briefcase, GraduationCap } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import '../../styles/cards.css';
import './Offers.css';

const Offers = () => {
  const { offers, addOffer, updateOffer, deleteOffer } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [formData, setFormData] = useState({
    type: 'job',
    title: '',
    description: '',
    status: 'draft',
    publishDate: '',
    expiryDate: '',
    location: '',
    department: '',
    requirements: '',
    author: '',
    category: '',
    content: '',
    image: '',
    excerpt: ''
  });

  const typeParam = searchParams.get('type');
  const validTypes = ['all', 'job', 'internship', 'article'];
  const filterType = validTypes.includes(typeParam) ? typeParam : 'all';

  useEffect(() => {
    if (!typeParam) {
      setSearchParams({ type: 'all' }, { replace: true });
    }
  }, [typeParam, setSearchParams]);

  const handleFilterChange = (type) => {
    setSearchParams({ type });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const offerData = {
      ...formData,
      requirements: formData.requirements
        ? formData.requirements.split('\n').filter(r => r.trim())
        : []
    };

    if (selectedOffer) {
      updateOffer(selectedOffer.id, offerData);
    } else {
      addOffer(offerData);
    }
    closeModal();
  };

  const openModal = (offer = null) => {
    if (offer) {
      setSelectedOffer(offer);
      setFormData({
        ...offer,
        publishDate: offer.publishDate ? offer.publishDate.split('T')[0] : '',
        expiryDate: offer.expiryDate ? offer.expiryDate.split('T')[0] : '',
        requirements: Array.isArray(offer.requirements) ? offer.requirements.join('\n') : ''
      });
    } else {
      setSelectedOffer(null);
      setFormData({
        type: 'job',
        title: '',
        description: '',
        status: 'draft',
        publishDate: '',
        expiryDate: '',
        location: '',
        department: '',
        requirements: '',
        author: '',
        category: '',
        content: '',
        image: '',
        excerpt: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOffer(null);
  };

  const openDetailModal = (offer) => {
    setSelectedOffer(offer);
    setIsDetailModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) {
      deleteOffer(id);
    }
  };

  const toggleStatus = (offerId, currentStatus) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published';
    const updates = {
      status: newStatus,
      publishDate: newStatus === 'published' ? new Date().toISOString() : null
    };
    updateOffer(offerId, updates);
  };

  const filteredOffers = filterType === 'all'
    ? offers
    : offers.filter(offer => offer.type === filterType);

  const typeIcons = {
    job: Briefcase,
    internship: GraduationCap,
    article: FileText
  };

  const typeLabels = {
    job: 'Emploi',
    internship: 'Stage',
    article: 'Article'
  };

  return (
    <div className="offers-page">
      <div className="page-header">
        <div>
          <h2>Gestion des Offres</h2>
          <p className="page-subtitle">{filteredOffers.length} offre{filteredOffers.length > 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary" onClick={() => openModal()}>
          <Plus size={20} />
          Nouvelle Offre
        </button>
      </div>

      <div className="filters">
        <button
          className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          Toutes ({offers.length})
        </button>
        <button
          className={`filter-btn ${filterType === 'job' ? 'active' : ''}`}
          onClick={() => handleFilterChange('job')}
        >
          Emplois ({offers.filter(o => o.type === 'job').length})
        </button>
        <button
          className={`filter-btn ${filterType === 'internship' ? 'active' : ''}`}
          onClick={() => handleFilterChange('internship')}
        >
          Stages ({offers.filter(o => o.type === 'internship').length})
        </button>
        <button
          className={`filter-btn ${filterType === 'article' ? 'active' : ''}`}
          onClick={() => handleFilterChange('article')}
        >
          Articles ({offers.filter(o => o.type === 'article').length})
        </button>
      </div>

      <div className="offers-grid">
        {filteredOffers.map(offer => {
          const Icon = typeIcons[offer.type];
          return (
            <div key={offer.id} className={`offer-card offer-${offer.type}`}>
              <div className="offer-card-header">
                <div className="offer-type-badge">
                  <Icon size={16} />
                  {typeLabels[offer.type]}
                </div>
                <div className="action-buttons">
                  <button
                    className="btn-icon"
                    onClick={() => openDetailModal(offer)}
                    title="Voir détails"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => openModal(offer)}
                    title="Modifier"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    className="btn-icon btn-danger"
                    onClick={() => handleDelete(offer.id)}
                    title="Supprimer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 className="offer-title">{offer.title}</h3>
              <p className="offer-description">{offer.description}</p>

              <div className="offer-meta">
                {offer.location && (
                  <div className="meta-item">
                    <span>📍 {offer.location}</span>
                  </div>
                )}
                {offer.department && (
                  <div className="meta-item">
                    <span>🏢 {offer.department}</span>
                  </div>
                )}
                {offer.category && (
                  <div className="meta-item">
                    <span>📂 {offer.category}</span>
                  </div>
                )}
                {offer.author && (
                  <div className="meta-item">
                    <span>✍️ {offer.author}</span>
                  </div>
                )}
              </div>

              <div className="offer-footer">
                <div className="offer-status-section">
                  <StatusBadge status={offer.status} />
                  {offer.publishDate && (
                    <span className="publish-date">
                      {format(new Date(offer.publishDate), 'dd MMM yyyy', { locale: fr })}
                    </span>
                  )}
                </div>
                <div className="offer-actions">
                  {offer.type !== 'article' && (
                    <span className="applications-count">
                      {offer.applications} candidature{offer.applications > 1 ? 's' : ''}
                    </span>
                  )}
                  <button
                    className={`status-toggle ${offer.status === 'published' ? 'published' : ''}`}
                    onClick={() => toggleStatus(offer.id, offer.status)}
                  >
                    {offer.status === 'published' ? 'Dépublier' : 'Publier'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredOffers.length === 0 && (
          <div className="empty-state-card">
            <p>Aucune offre trouvée</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedOffer ? 'Modifier l\'Offre' : 'Nouvelle Offre'}
        size="large"
      >
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              required
            >
              <option value="job">Emploi</option>
              <option value="internship">Stage</option>
              <option value="article">Article</option>
            </select>
          </div>

          <div className="form-group">
            <label>Titre</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          {formData.type === 'article' ? (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label>URL Image</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <div className="form-group">
                  <label>Auteur</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Extrait (Excerpt)</label>
                <textarea
                  rows="2"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Bref résumé..."
                />
              </div>

              <div className="form-group">
                <label>Catégorie</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
            </>
          ) : (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label>Localisation</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Département</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Prérequis (un par ligne)</label>
                <textarea
                  rows="4"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="Bac+5 en informatique&#10;Expérience en Python&#10;Autonomie et esprit d'équipe"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date d'expiration</label>
                  <input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  />
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label>Contenu Complet (HTML autorisé)</label>
            <textarea
              rows="8"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder={formData.type === 'article' ? "Rédigez le contenu de l'article..." : "Détails complets de l'offre..."}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={closeModal}>
              Annuler
            </button>
            <button type="submit" className="btn-primary">
              {selectedOffer ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="Détails de l'Offre"
        size="large"
      >
        {selectedOffer && (
          <div className="offer-details">
            <div className="detail-section">
              <h3>Informations</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Type:</strong>
                  <span>{typeLabels[selectedOffer.type]}</span>
                </div>
                <div className="detail-item">
                  <strong>Statut:</strong>
                  <StatusBadge status={selectedOffer.status} />
                </div>
                {selectedOffer.location && (
                  <div className="detail-item">
                    <strong>Localisation:</strong>
                    <span>{selectedOffer.location}</span>
                  </div>
                )}
                {selectedOffer.department && (
                  <div className="detail-item">
                    <strong>Département:</strong>
                    <span>{selectedOffer.department}</span>
                  </div>
                )}
                {selectedOffer.author && (
                  <div className="detail-item">
                    <strong>Auteur:</strong>
                    <span>{selectedOffer.author}</span>
                  </div>
                )}
                {selectedOffer.category && (
                  <div className="detail-item">
                    <strong>Catégorie:</strong>
                    <span>{selectedOffer.category}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="detail-section">
              <h3>Titre</h3>
              <p className="detail-title">{selectedOffer.title}</p>
            </div>

            <div className="detail-section">
              <h3>Description</h3>
              <p>{selectedOffer.description}</p>
            </div>

            {selectedOffer.content && (
              <div className="detail-section">
                <h3>Contenu</h3>
                <div className="content-preview">{selectedOffer.content}</div>
              </div>
            )}

            {selectedOffer.requirements && selectedOffer.requirements.length > 0 && (
              <div className="detail-section">
                <h3>Prérequis</h3>
                <ul className="requirements-list">
                  {selectedOffer.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
            )}

            {selectedOffer.type !== 'article' && (
              <div className="detail-section">
                <h3>Candidatures</h3>
                <p className="applications-stat">
                  {selectedOffer.applications} candidature{selectedOffer.applications > 1 ? 's' : ''} reçue{selectedOffer.applications > 1 ? 's' : ''}
                </p>
              </div>
            )}

            {selectedOffer.publishDate && (
              <div className="detail-section">
                <h3>Dates</h3>
                <p>
                  Publié le {format(new Date(selectedOffer.publishDate), 'dd MMMM yyyy', { locale: fr })}
                  {selectedOffer.expiryDate && (
                    <> - Expire le {format(new Date(selectedOffer.expiryDate), 'dd MMMM yyyy', { locale: fr })}</>
                  )}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Offers;
