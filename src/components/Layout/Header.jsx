import { Bell, Search, User } from 'lucide-react';
import './Header.css';

const Header = ({ title }) => {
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

        <button className="icon-button">
          <Bell size={20} />
          <span className="badge">3</span>
        </button>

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
