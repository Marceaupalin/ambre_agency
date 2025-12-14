import { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { useSearchParams } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, MessageSquare, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import '../../styles/cards.css';
import './Users.css';

const Users = () => {
  const { users, addUser, updateUser, deleteUser, addInteraction } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isInteractionModalOpen, setIsInteractionModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    status: 'contact',
    source: 'website_form'
  });
  const [interactionData, setInteractionData] = useState({
    type: 'email',
    note: ''
  });

  const statusParam = searchParams.get('status');
  const validStatuses = ['all', 'contact', 'qualified', 'client'];
  const filterStatus = validStatuses.includes(statusParam) ? statusParam : 'all';

  useEffect(() => {
    if (!statusParam) {
      setSearchParams({ status: 'all' }, { replace: true });
    }
  }, [statusParam, setSearchParams]);

  const handleFilterChange = (status) => {
    setSearchParams({ status });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedUser) {
      updateUser(selectedUser.id, formData);
    } else {
      addUser(formData);
    }
    closeModal();
  };

  const openModal = (user = null) => {
    if (user) {
      setSelectedUser(user);
      setFormData(user);
    } else {
      setSelectedUser(null);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        status: 'contact',
        source: 'website_form'
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const openDetailModal = (user) => {
    setSelectedUser(user);
    setIsDetailModalOpen(true);
  };

  const openInteractionModal = (user) => {
    setSelectedUser(user);
    setInteractionData({ type: 'email', note: '' });
    setIsInteractionModalOpen(true);
  };

  const handleAddInteraction = (e) => {
    e.preventDefault();
    addInteraction(selectedUser.id, interactionData);
    setIsInteractionModalOpen(false);
    setSelectedUser(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce contact ?')) {
      deleteUser(id);
    }
  };

  const filteredUsers = filterStatus === 'all'
    ? users
    : users.filter(user => user.status === filterStatus);

  const sourceLabels = {
    website_form: 'Formulaire Web',
    demo_request: 'Demande Démo',
    appointment: 'Prise RDV',
    referral: 'Référence',
    other: 'Autre'
  };

  return (
    <div className="users-page">
      <div className="page-header">
        <div>
          <h2>Gestion des Clients</h2>
          <p className="page-subtitle">{filteredUsers.length} contact{filteredUsers.length > 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary" onClick={() => openModal()}>
          <Plus size={20} />
          Nouveau Contact
        </button>
      </div>

      <div className="filters">
        <button
          className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          Tous ({users.length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'contact' ? 'active' : ''}`}
          onClick={() => handleFilterChange('contact')}
        >
          Contacts ({users.filter(u => u.status === 'contact').length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'qualified' ? 'active' : ''}`}
          onClick={() => handleFilterChange('qualified')}
        >
          Qualifiés ({users.filter(u => u.status === 'qualified').length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'client' ? 'active' : ''}`}
          onClick={() => handleFilterChange('client')}
        >
          Clients ({users.filter(u => u.status === 'client').length})
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Entreprise</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Statut</th>
              <th>Source</th>
              <th>Créé le</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <strong>{user.name}</strong>
                </td>
                <td>{user.company}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <StatusBadge status={user.status} />
                </td>
                <td>{sourceLabels[user.source]}</td>
                <td>{format(new Date(user.createdAt), 'dd/MM/yyyy', { locale: fr })}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-icon"
                      onClick={() => openDetailModal(user)}
                      title="Voir détails"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => openInteractionModal(user)}
                      title="Ajouter interaction"
                    >
                      <MessageSquare size={16} />
                    </button>
                    <button
                      className="btn-icon"
                      onClick={() => openModal(user)}
                      title="Modifier"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn-icon btn-danger"
                      onClick={() => handleDelete(user.id)}
                      title="Supprimer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedUser ? 'Modifier le Contact' : 'Nouveau Contact'}
      >
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Nom complet</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Entreprise</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Téléphone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Statut</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="contact">Contact</option>
                <option value="qualified">Qualifié</option>
                <option value="client">Client</option>
              </select>
            </div>

            <div className="form-group">
              <label>Source</label>
              <select
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              >
                <option value="website_form">Formulaire Web</option>
                <option value="demo_request">Demande Démo</option>
                <option value="appointment">Prise RDV</option>
                <option value="referral">Référence</option>
                <option value="other">Autre</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={closeModal}>
              Annuler
            </button>
            <button type="submit" className="btn-primary">
              {selectedUser ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="Détails du Contact"
        size="large"
      >
        {selectedUser && (
          <div className="user-details">
            <div className="detail-section">
              <h3>Informations</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Nom:</strong>
                  <span>{selectedUser.name}</span>
                </div>
                <div className="detail-item">
                  <strong>Email:</strong>
                  <span>{selectedUser.email}</span>
                </div>
                <div className="detail-item">
                  <strong>Entreprise:</strong>
                  <span>{selectedUser.company}</span>
                </div>
                <div className="detail-item">
                  <strong>Téléphone:</strong>
                  <span>{selectedUser.phone}</span>
                </div>
                <div className="detail-item">
                  <strong>Statut:</strong>
                  <StatusBadge status={selectedUser.status} />
                </div>
                <div className="detail-item">
                  <strong>Source:</strong>
                  <span>{sourceLabels[selectedUser.source]}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3>Historique des Interactions</h3>
              <div className="timeline">
                {selectedUser.interactions.length === 0 ? (
                  <p className="empty-state">Aucune interaction enregistrée</p>
                ) : (
                  selectedUser.interactions
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .map((interaction, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-dot" />
                        <div className="timeline-content">
                          <div className="timeline-header">
                            <strong>{interaction.type}</strong>
                            <span className="timeline-date">
                              {format(new Date(interaction.date), 'dd MMM yyyy à HH:mm', { locale: fr })}
                            </span>
                          </div>
                          <p style={{ whiteSpace: 'pre-wrap' }}>{interaction.note}</p>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={isInteractionModalOpen}
        onClose={() => setIsInteractionModalOpen(false)}
        title="Nouvelle Interaction"
      >
        <form onSubmit={handleAddInteraction} className="form">
          <div className="form-group">
            <label>Type</label>
            <select
              value={interactionData.type}
              onChange={(e) => setInteractionData({ ...interactionData, type: e.target.value })}
            >
              <option value="email">Email</option>
              <option value="call">Appel</option>
              <option value="meeting">Réunion</option>
              <option value="form">Formulaire</option>
              <option value="appointment">Rendez-vous</option>
              <option value="payment">Paiement</option>
            </select>
          </div>

          <div className="form-group">
            <label>Note</label>
            <textarea
              rows="4"
              value={interactionData.note}
              onChange={(e) => setInteractionData({ ...interactionData, note: e.target.value })}
              placeholder="Décrivez l'interaction..."
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setIsInteractionModalOpen(false)}>
              Annuler
            </button>
            <button type="submit" className="btn-primary">
              Ajouter
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Users;
