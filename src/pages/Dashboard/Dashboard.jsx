import { useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { Users, FolderKanban, Megaphone, TrendingUp, Calendar, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import StatusBadge from '../../components/common/StatusBadge';
import '../../styles/cards.css';
import './Dashboard.css';

const Dashboard = () => {
  const { users, projects, offers, updateUser } = useData();

  // Temporary Migration: Fix 'lead' status to 'contact'
  useEffect(() => {
    const leads = users.filter(u => u.status === 'lead');
    if (leads.length > 0) {
      console.log(`Migrating ${leads.length} leads to contacts...`);
      leads.forEach(user => {
        updateUser(user.id, { status: 'contact' });
      });
    }
  }, [users, updateUser]);

  const stats = {
    totalContacts: users.length,
    qualifiedLeads: users.filter(u => u.status === 'qualified').length,
    activeClients: users.filter(u => u.status === 'client').length,
    activeProjects: projects.filter(p => p.status === 'in_progress').length,
    publishedOffers: offers.filter(o => o.status === 'published').length,
    totalApplications: offers.reduce((sum, o) => sum + o.applications, 0)
  };

  const recentInteractions = users
    .flatMap(user =>
      user.interactions.map(interaction => ({
        ...interaction,
        user
      }))
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 10);

  const interactionIcons = {
    form: '📝',
    meeting: '🤝',
    appointment: '📅',
    payment: '💰',
    email: '✉️',
    call: '📞'
  };

  return (
    <div className="dashboard">
      <div className="dashboard-stats-grid">
        <div className="stat-card stat-glass-card">
          <div className="stat-icon-wrapper">
            <Users size={24} className="stat-icon" />
          </div>
          <p className="stat-label">Total Contacts</p>
          <h3 className="stat-value">{stats.totalContacts}</h3>
          <p className="stat-change positive">
            <TrendingUp size={14} />
            +{stats.qualifiedLeads} qualifiés
          </p>
        </div>

        <div className="stat-card stat-glass-card">
          <div className="stat-icon-wrapper">
            <CheckCircle size={24} className="stat-icon" />
          </div>
          <p className="stat-label">Clients Actifs</p>
          <h3 className="stat-value">{stats.activeClients}</h3>
          <p className="stat-change">
            {((stats.activeClients / stats.totalContacts) * 100).toFixed(0)}% conversion
          </p>
        </div>

        <div className="stat-card stat-glass-card">
          <div className="stat-icon-wrapper">
            <FolderKanban size={24} className="stat-icon" />
          </div>
          <p className="stat-label">Projets en Cours</p>
          <h3 className="stat-value">{stats.activeProjects}</h3>
          <p className="stat-change">
            Sur {projects.length} total
          </p>
        </div>

        <div className="stat-card stat-glass-card">
          <div className="stat-icon-wrapper">
            <Megaphone size={24} className="stat-icon" />
          </div>
          <p className="stat-label">Offres Publiées</p>
          <h3 className="stat-value">{stats.publishedOffers}</h3>
          <p className="stat-change">
            {stats.totalApplications} candidatures
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card list-glass-card">
          <div className="card-header">
            <h3 className="card-title">Interactions Récentes</h3>
            <Calendar size={20} color="#FC9E86" />
          </div>
          <div className="interactions-list">
            {recentInteractions.length === 0 ? (
              <p className="empty-state">Aucune interaction récente</p>
            ) : (
              recentInteractions.map((interaction, index) => (
                <div
                  key={index}
                  className="interaction-item list-item-glass"
                >
                  <div className="interaction-icon">
                    {interactionIcons[interaction.type] || '📌'}
                  </div>
                  <div className="interaction-content">
                    <div className="interaction-header">
                      <strong>{interaction.user.name}</strong>
                      <span className="interaction-company">{interaction.user.company}</span>
                    </div>
                    <p className="interaction-note" style={{ whiteSpace: 'pre-wrap' }}>{interaction.note}</p>
                    <span className="interaction-date">
                      {format(new Date(interaction.date), 'dd MMM yyyy à HH:mm', { locale: fr })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="dashboard-card list-glass-card">
          <div className="card-header">
            <h3 className="card-title">Projets Actifs</h3>
            <FolderKanban size={20} color="#FC9E86" />
          </div>
          <div className="projects-list">
            {projects.filter(p => p.status === 'in_progress' || p.status === 'planned').length === 0 ? (
              <p className="empty-state">Aucun projet actif</p>
            ) : (
              projects
                .filter(p => p.status === 'in_progress' || p.status === 'planned')
                .map(project => {
                  const client = users.find(u => u.id === project.clientId);
                  return (
                    <div
                      key={project.id}
                      className="project-item list-item-glass"
                    >
                      <div className="project-header">
                        <h4 className="project-name">{project.name}</h4>
                        <StatusBadge status={project.status} />
                      </div>
                      <p className="project-client">{client?.company}</p>
                      <div className="project-progress">
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="progress-text">{project.progress}%</span>
                      </div>
                      <div className="project-meta">
                        <StatusBadge status={project.priority} />
                        <span className="project-budget">{project.budget.toLocaleString('fr-FR')} €</span>
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>

        <div className="dashboard-card list-glass-card">
          <div className="card-header">
            <h3 className="card-title">Répartition par Source</h3>
          </div>
          <div className="source-stats">
            {Object.entries(
              users.reduce((acc, user) => {
                acc[user.source] = (acc[user.source] || 0) + 1;
                return acc;
              }, {})
            ).map(([source, count]) => {
              const sourceLabels = {
                website_form: 'Formulaire Web',
                demo_request: 'Demande Démo',
                appointment: 'Prise RDV',
                referral: 'Référence',
                other: 'Autre'
              };
              return (
                <div key={source} className="source-item">
                  <span className="source-label">{sourceLabels[source] || source}</span>
                  <div className="source-bar">
                    <div
                      className="source-fill"
                      style={{ width: `${(count / users.length) * 100}%` }}
                    />
                  </div>
                  <span className="source-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dashboard-card list-glass-card">
          <div className="card-header">
            <h3 className="card-title">Offres Actives</h3>
            <Megaphone size={20} color="#FC9E86" />
          </div>
          <div className="offers-list">
            {offers.filter(o => o.status === 'published').length === 0 ? (
              <p className="empty-state">Aucune offre publiée</p>
            ) : (
              offers
                .filter(o => o.status === 'published')
                .map(offer => {
                  const typeLabels = {
                    internship: '🎓 Stage',
                    job: '💼 Emploi',
                    article: '📰 Article'
                  };
                  return (
                    <div
                      key={offer.id}
                      className="offer-item list-item-glass"
                    >
                      <div className="offer-header">
                        <span className="offer-type">{typeLabels[offer.type]}</span>
                        <span className="offer-applications">{offer.applications} candidatures</span>
                      </div>
                      <h4 className="offer-title">{offer.title}</h4>
                      {offer.location && (
                        <p className="offer-location">📍 {offer.location}</p>
                      )}
                    </div>
                  );
                })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
