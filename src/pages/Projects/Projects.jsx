import { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { useSearchParams } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import Modal from '../../components/common/Modal';
import StatusBadge from '../../components/common/StatusBadge';
import '../../styles/cards.css';
import './Projects.css';

const Projects = () => {
  const { projects, users, addProject, updateProject, deleteProject } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    clientId: '',
    status: 'proposal',
    priority: 'medium',
    startDate: '',
    endDate: '',
    description: '',
    budget: '',
    team: ''
  });

  const statusParam = searchParams.get('status');
  const validStatuses = ['all', 'proposal', 'planned', 'in_progress', 'completed', 'cancelled'];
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
    const projectData = {
      ...formData,
      budget: parseFloat(formData.budget),
      clientId: parseInt(formData.clientId),
      team: formData.team.split(',').map(t => t.trim()).filter(t => t)
    };

    if (selectedProject) {
      updateProject(selectedProject.id, projectData);
    } else {
      addProject(projectData);
    }
    closeModal();
  };

  const openModal = (project = null) => {
    if (project) {
      setSelectedProject(project);
      setFormData({
        ...project,
        startDate: project.startDate ? project.startDate.split('T')[0] : '',
        endDate: project.endDate ? project.endDate.split('T')[0] : '',
        team: project.team.join(', ')
      });
    } else {
      setSelectedProject(null);
      setFormData({
        name: '',
        clientId: '',
        status: 'proposal',
        priority: 'medium',
        startDate: '',
        endDate: '',
        description: '',
        budget: '',
        team: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const openDetailModal = (project) => {
    setSelectedProject(project);
    setIsDetailModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      deleteProject(id);
    }
  };

  const handleProgressChange = (projectId, newProgress) => {
    updateProject(projectId, { progress: parseInt(newProgress) });
  };

  const filteredProjects = filterStatus === 'all'
    ? projects
    : projects.filter(project => project.status === filterStatus);

  return (
    <div className="projects-page">
      <div className="page-header">
        <div>
          <h2>Gestion des Projets</h2>
          <p className="page-subtitle">{filteredProjects.length} projet{filteredProjects.length > 1 ? 's' : ''}</p>
        </div>
        <button className="btn-primary" onClick={() => openModal()}>
          <Plus size={20} />
          Nouveau Projet
        </button>
      </div>

      <div className="filters">
        <button
          className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => handleFilterChange('all')}
        >
          Tous ({projects.length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'proposal' ? 'active' : ''}`}
          onClick={() => handleFilterChange('proposal')}
        >
          Propositions ({projects.filter(p => p.status === 'proposal').length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'planned' ? 'active' : ''}`}
          onClick={() => handleFilterChange('planned')}
        >
          Planifiés ({projects.filter(p => p.status === 'planned').length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'in_progress' ? 'active' : ''}`}
          onClick={() => handleFilterChange('in_progress')}
        >
          En cours ({projects.filter(p => p.status === 'in_progress').length})
        </button>
        <button
          className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
          onClick={() => handleFilterChange('completed')}
        >
          Terminés ({projects.filter(p => p.status === 'completed').length})
        </button>
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => {
          const client = users.find(u => u.id === project.clientId);
          return (
            <div key={project.id} className="project-card">
              <div className="project-card-header">
                <div className="project-badges">
                  <StatusBadge status={project.status} />
                  <StatusBadge status={project.priority} />
                </div>
                <div className="action-buttons">
                  <button
                    className="btn-icon"
                    onClick={() => openDetailModal(project)}
                    title="Voir détails"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => openModal(project)}
                    title="Modifier"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    className="btn-icon btn-danger"
                    onClick={() => handleDelete(project.id)}
                    title="Supprimer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-client">
                {client ? `${client.name} - ${client.company}` : 'Client non trouvé'}
              </p>
              <p className="project-description">{project.description}</p>

              <div className="project-progress-section">
                <div className="progress-header">
                  <span className="progress-label">Progression</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={project.progress}
                    onChange={(e) => handleProgressChange(project.id, e.target.value)}
                    className="progress-input"
                  />
                  <span className="progress-percent">%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="project-meta">
                <div className="meta-item">
                  <Calendar size={14} />
                  {project.startDate && project.endDate ? (
                    <span>
                      {format(new Date(project.startDate), 'dd/MM/yy')} - {format(new Date(project.endDate), 'dd/MM/yy')}
                    </span>
                  ) : (
                    <span>Dates à définir</span>
                  )}
                </div>
                <div className="meta-budget">
                  {project.budget.toLocaleString('fr-FR')} €
                </div>
              </div>

              {project.team.length > 0 && (
                <div className="project-team">
                  <strong>Équipe:</strong> {project.team.join(', ')}
                </div>
              )}
            </div>
          );
        })}

        {filteredProjects.length === 0 && (
          <div className="empty-state-card">
            <p>Aucun projet trouvé</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedProject ? 'Modifier le Projet' : 'Nouveau Projet'}
        size="large"
      >
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Nom du projet</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Client</label>
            <select
              value={formData.clientId}
              onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
              required
            >
              <option value="">Sélectionner un client</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>
                  {user.name} - {user.company}
                </option>
              ))}
            </select>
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

          <div className="form-row">
            <div className="form-group">
              <label>Statut</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="proposal">Proposition</option>
                <option value="planned">Planifié</option>
                <option value="in_progress">En cours</option>
                <option value="completed">Terminé</option>
                <option value="cancelled">Annulé</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priorité</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="low">Basse</option>
                <option value="medium">Moyenne</option>
                <option value="high">Haute</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date de début</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Date de fin</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Budget (€)</label>
            <input
              type="number"
              step="0.01"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Équipe (séparée par des virgules)</label>
            <input
              type="text"
              value={formData.team}
              onChange={(e) => setFormData({ ...formData, team: e.target.value })}
              placeholder="ex: Chef de projet, Développeur, Designer"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={closeModal}>
              Annuler
            </button>
            <button type="submit" className="btn-primary">
              {selectedProject ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="Détails du Projet"
        size="large"
      >
        {selectedProject && (() => {
          const client = users.find(u => u.id === selectedProject.clientId);
          return (
            <div className="project-details">
              <div className="detail-section">
                <h3>Informations du Projet</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <strong>Nom:</strong>
                    <span>{selectedProject.name}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Client:</strong>
                    <span>{client ? `${client.name} - ${client.company}` : 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Statut:</strong>
                    <StatusBadge status={selectedProject.status} />
                  </div>
                  <div className="detail-item">
                    <strong>Priorité:</strong>
                    <StatusBadge status={selectedProject.priority} />
                  </div>
                  <div className="detail-item">
                    <strong>Budget:</strong>
                    <span>{selectedProject.budget.toLocaleString('fr-FR')} €</span>
                  </div>
                  <div className="detail-item">
                    <strong>Progression:</strong>
                    <span>{selectedProject.progress}%</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Description</h3>
                <p>{selectedProject.description}</p>
              </div>

              {selectedProject.startDate && selectedProject.endDate && (
                <div className="detail-section">
                  <h3>Période</h3>
                  <p>
                    Du {format(new Date(selectedProject.startDate), 'dd MMMM yyyy', { locale: fr })} au{' '}
                    {format(new Date(selectedProject.endDate), 'dd MMMM yyyy', { locale: fr })}
                  </p>
                </div>
              )}

              {selectedProject.team.length > 0 && (
                <div className="detail-section">
                  <h3>Équipe</h3>
                  <div className="team-list">
                    {selectedProject.team.map((member, index) => (
                      <span key={index} className="team-member">
                        {member}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Modal>
    </div>
  );
};

export default Projects;
