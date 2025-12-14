import { useState, useRef, useEffect } from 'react';
import { Bell, Search, User, X, Info, AlertTriangle, Clock } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { format, subDays, addDays, isAfter, isBefore } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ title }) => {
  const { users, projects, offers } = useData();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Calculate notifications
  const getNotifications = () => {
    const notifs = [];
    const now = new Date();

    // 1. New Contacts (last 48h)
    const newContacts = users.filter(u =>
      isAfter(new Date(u.createdAt), subDays(now, 2))
    );
    newContacts.forEach(contact => {
      notifs.push({
        id: `contact-${contact.id}`,
        type: 'contact',
        title: 'Nouveau Contact',
        message: `${contact.name} (${contact.company || 'Sans entreprise'})`,
        date: contact.createdAt,
        link: '/dashboard/users?status=all' // Or open detail modal logic if possible, simplistic link for now
      });
    });

    // 2. Project Deadlines (next 7 days)
    const deadlineProjects = projects.filter(p =>
      p.endDate &&
      p.status === 'in_progress' &&
      isAfter(new Date(p.endDate), now) &&
      isBefore(new Date(p.endDate), addDays(now, 7))
    );
    deadlineProjects.forEach(project => {
      notifs.push({
        id: `project-${project.id}`,
        type: 'deadline',
        title: 'Deadline Approchante',
        message: `Projet "${project.name}" se termine le ${format(new Date(project.endDate), 'dd/MM')}`,
        date: project.endDate, // Sort by deadline
        link: '/dashboard/projects'
      });
    });

    // 3. Offer Expiration (next 7 days)
    const expiringOffers = offers.filter(o =>
      o.expiryDate &&
      o.status === 'published' &&
      isAfter(new Date(o.expiryDate), now) &&
      isBefore(new Date(o.expiryDate), addDays(now, 7))
    );
    expiringOffers.forEach(offer => {
      notifs.push({
        id: `offer-${offer.id}`,
        type: 'expiry',
        title: 'Offre expirante',
        message: `"${offer.title}" expire bientôt`,
        date: offer.expiryDate,
        link: '/dashboard/offers'
      });
    });

    // Sort by date (newest/most urgent first)
    return notifs.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const notifications = getNotifications();

  const handleNotificationClick = (link) => {
    setShowNotifications(false);
    navigate(link);
  };

  const getIcon = (type) => {
    switch (type) {
      case 'contact': return <User size={16} className="notif-icon-contact" />;
      case 'deadline': return <AlertTriangle size={16} className="notif-icon-deadline" />;
      case 'expiry': return <Clock size={16} className="notif-icon-expiry" />;
      default: return <Info size={16} />;
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <h2 className="header-title">{title}</h2>
      </div>

      <div className="header-right">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Rechercher..." />
        </div>

        <div className="notification-container" ref={notificationRef}>
          <button
            className={`icon-button ${showNotifications ? 'active' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {notifications.length > 0 && (
              <span className="badge">{notifications.length}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
                <button className="close-btn" onClick={() => setShowNotifications(false)}>
                  <X size={16} />
                </button>
              </div>

              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="empty-notifications">
                    <Bell size={24} opacity={0.3} />
                    <p>Aucune nouvelle notification</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      className={`notification-item ${notif.type}`}
                      onClick={() => handleNotificationClick(notif.link)}
                    >
                      <div className="notification-icon-wrapper">
                        {getIcon(notif.type)}
                      </div>
                      <div className="notification-content">
                        <h4>{notif.title}</h4>
                        <p>{notif.message}</p>
                        <span className="notification-time">
                          {notif.type === 'contact'
                            ? format(new Date(notif.date), 'dd MMM HH:mm', { locale: fr })
                            : `Échéance : ${format(new Date(notif.date), 'dd MMM', { locale: fr })}`
                          }
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="user-menu">
          <div className="user-avatar">
            <User size={20} />
          </div>
          <span className="user-name">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
