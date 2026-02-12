import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  FiHome, FiFileText, FiBarChart2, FiFolder, FiAward, 
  FiUser, FiHelpCircle, FiShield, FiSearch, FiBell, FiGlobe 
} from 'react-icons/fi';
import './styles.css';

const nav = [
  { to: '/', label: 'Dashboard', icon: FiHome },
  { to: '/citizen/report', label: 'Report Issue', icon: FiFileText },
  { to: '/citizen/track', label: 'Track Status', icon: FiBarChart2 },
  { to: '/citizen/history', label: 'My Complaints', icon: FiFolder },
  { to: '/citizen/leaderboard', label: 'Leaderboard', icon: FiAward },
  { to: '/citizen/profile', label: 'Profile', icon: FiUser },
  { to: '/citizen/help', label: 'Help', icon: FiHelpCircle },
  { to: '/authority', label: 'Authority', icon: FiShield },
  { to: '/admin', label: 'Admin', icon: FiShield }
];

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  return (
    <div className="cc-app">
      <aside className="cc-sidebar">
        <div className="cc-brand">CityConnect</div>
        <nav className="cc-nav">
          {nav.map(item => {
            const IconComponent = item.icon;
            return (
              <Link key={item.to} to={item.to} className={`cc-nav-item ${location.pathname === item.to ? 'active' : ''}`}>
                <span className="cc-nav-icon"><IconComponent /></span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="cc-footer">v0.1 • Clean</div>
      </aside>
      <div className="cc-main">
        <header className="cc-topbar">
          <div className="cc-search">
            <FiSearch style={{position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af'}} />
            <input placeholder="Search tickets, areas..." style={{paddingLeft: '40px'}} />
          </div>
          <div className="cc-actions">
            <button className="cc-icon-btn"><FiBell /></button>
            <button className="cc-icon-btn"><FiGlobe /></button>
            <div className="cc-avatar">RK</div>
          </div>
        </header>
        <div className="cc-content">
          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;


