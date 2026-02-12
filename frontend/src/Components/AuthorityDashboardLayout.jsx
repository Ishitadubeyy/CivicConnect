import React from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiAward, FiUser, FiHelpCircle, FiShield,
  FiSearch, FiBell, FiGlobe, FiLogOut 
} from 'react-icons/fi';
import { useUser } from './UserContext';
import './styles.css';

const authorityNav = [
  { to: '/authority/dashboard', label: 'Dashboard', icon: FiHome },
  { to: '/authority/leaderboard', label: 'Leaderboard', icon: FiAward },
  { to: '/authority/profile', label: 'Profile', icon: FiUser },
  { to: '/authority/help', label: 'Help', icon: FiHelpCircle }
];

const AuthorityDashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useUser();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="cc-app">
      <aside className="cc-sidebar">
        <div className="cc-brand">CityConnect</div>
        <nav className="cc-nav">
          {authorityNav.map(item => {
            const IconComponent = item.icon;
            return (
              <Link key={item.to} to={item.to} className={`cc-nav-item ${location.pathname === item.to ? 'active' : ''}`}>
                <span className="cc-nav-icon"><IconComponent /></span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="cc-footer">v0.1 • Authority Portal</div>
      </aside>
      <div className="cc-main">
        <header className="cc-topbar">
          <div className="cc-search">
            <FiSearch style={{position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af'}} />
            <input placeholder="Search complaints, citizens..." style={{paddingLeft: '40px'}} />
          </div>
          <div className="cc-actions">
            <button className="cc-icon-btn"><FiBell /></button>
            <button className="cc-icon-btn"><FiGlobe /></button>
            <button className="cc-icon-btn" onClick={handleLogout} title="Logout"><FiLogOut /></button>
            <div className="cc-avatar">{user?.name?.charAt(0) || 'A'}</div>
          </div>
        </header>
        <div className="cc-content">
          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
};

export default AuthorityDashboardLayout;
