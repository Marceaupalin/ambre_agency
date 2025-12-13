import './StatusBadge.css';

const statusConfig = {
  // User statuses
  contact: { label: 'Contact', color: 'gray' },
  qualified: { label: 'Qualifié', color: 'blue' },
  client: { label: 'Client', color: 'green' },

  // Project statuses
  proposal: { label: 'Proposition', color: 'purple' },
  planned: { label: 'Planifié', color: 'blue' },
  in_progress: { label: 'En cours', color: 'yellow' },
  completed: { label: 'Terminé', color: 'green' },
  cancelled: { label: 'Annulé', color: 'red' },

  // Offer statuses
  draft: { label: 'Brouillon', color: 'gray' },
  published: { label: 'Publié', color: 'green' },
  expired: { label: 'Expiré', color: 'red' },

  // Priority
  low: { label: 'Basse', color: 'blue' },
  medium: { label: 'Moyenne', color: 'yellow' },
  high: { label: 'Haute', color: 'red' }
};

const StatusBadge = ({ status }) => {
  const config = statusConfig[status] || { label: status, color: 'gray' };

  return (
    <span className={`status-badge status-${config.color}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;
