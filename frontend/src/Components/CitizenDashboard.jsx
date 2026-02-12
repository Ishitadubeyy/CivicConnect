import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFileText, FiTrendingUp, FiUsers, FiBarChart2, FiFolder, FiAward, FiUser, FiHelpCircle } from 'react-icons/fi';
import './styles.css';
import TrackStatusModal from './TrackStatusModal';

const CitizenDashboard = () => {
  const [showTracker, setShowTracker] = useState(false);
  
  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>Citizen Dashboard</h1>
          <p>Your gateway to transparent civic engagement and issue resolution</p>
        </div>

        <div className="stats-grid">
          {/* Report New Issue */}
          <div className="stat-card">
            <div className="stat-icon" style={{color: '#1e40af', fontSize: '2.5rem', marginBottom: '16px'}}>
              <FiFileText />
            </div>
            <div className="stat-label">Report New Issue</div>
            <p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>File a complaint about civic problems in your area</p>
            <Link className="btn btn-primary" to="/citizen/report">+ Start Report</Link>
          </div>

          {/* Track Status */}
          <div className="stat-card">
            <div className="stat-icon" style={{color: '#059669', fontSize: '2.5rem', marginBottom: '16px'}}>
              <FiTrendingUp />
            </div>
            <div className="stat-label">Track Status</div>
            <p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>Monitor progress of your submitted complaints</p>
            <button className="btn btn-primary" onClick={()=>setShowTracker(true)}>View Status</button>
          </div>

          {/* My Complaints */}
          <div className="stat-card">
            <div className="stat-icon" style={{color: '#dc2626', fontSize: '2.5rem', marginBottom: '16px'}}>
              <FiFolder />
            </div>
            <div className="stat-label">My Complaints</div>
            <p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>View all your submitted complaints and their history</p>
            <Link className="btn btn-primary" to="/citizen/history">View History</Link>
          </div>

          {/* Leaderboard */}
          <div className="stat-card">
            <div className="stat-icon" style={{color: '#7c3aed', fontSize: '2.5rem', marginBottom: '16px'}}>
              <FiAward />
            </div>
            <div className="stat-label">Leaderboard</div>
            <p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>See top contributors and community rankings</p>
            <Link className="btn btn-primary" to="/citizen/leaderboard">View Rankings</Link>
          </div>

          {/* Profile */}
          <div className="stat-card">
            <div className="stat-icon" style={{color: '#059669', fontSize: '2.5rem', marginBottom: '16px'}}>
              <FiUser />
            </div>
            <div className="stat-label">Profile</div>
            <p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>Manage your account settings and preferences</p>
            <Link className="btn btn-primary" to="/citizen/profile">Manage Profile</Link>
          </div>

          {/* Help */}
          <div className="stat-card">
            <div className="stat-icon" style={{color: '#f59e0b', fontSize: '2.5rem', marginBottom: '16px'}}>
              <FiHelpCircle />
            </div>
            <div className="stat-label">Help & Support</div>
            <p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>Get help with using the platform and support</p>
            <Link className="btn btn-primary" to="/citizen/help">Get Help</Link>
          </div>
        </div>
      </div>
      <TrackStatusModal isOpen={showTracker} onClose={()=>setShowTracker(false)} />
    </div>
  );
};

export default CitizenDashboard;
