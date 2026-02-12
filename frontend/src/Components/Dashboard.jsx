import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFileText, FiTrendingUp, FiUsers } from 'react-icons/fi';
import './styles.css';
import TrackStatusModal from './TrackStatusModal';

const Dashboard = () => {
	const [showTracker, setShowTracker] = useState(false);
	return (
		<div className="container">
			<div className="card fade-in">
				<div className="header">
					<h1>Welcome to CityConnect</h1>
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

					{/* Community */}
					<div className="stat-card">
						<div className="stat-icon" style={{color: '#1e40af', fontSize: '2.5rem', marginBottom: '16px'}}>
							<FiUsers />
						</div>
						<div className="stat-label">Community</div>
						<p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>See top contributors and department performance</p>
						<Link className="btn btn-primary" to="/citizen/leaderboard">View Rankings</Link>
					</div>
				</div>
			</div>
			<TrackStatusModal isOpen={showTracker} onClose={()=>setShowTracker(false)} />
		</div>
	);
};

export default Dashboard;
