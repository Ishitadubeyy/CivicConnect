import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaTools, FaUsers, FaInfoCircle, FaSignInAlt } from 'react-icons/fa';
import { FiFileText, FiBarChart2, FiAward, FiPlus, FiTrendingUp, FiUsers as FiUsersOutline } from 'react-icons/fi';
import './styles.css';

export default function InlineHome() {
	return (
		<div className="fade-in">
			{/* Navbar (same style as Home.jsx) */}
			<nav className="bg-white shadow p-4 flex justify-between items-center">
				<div className="text-2xl font-bold text-blue-700">CityConnect</div>
				<div className="flex gap-6">
					<Link to="/" className="hover:text-blue-600 flex items-center gap-1">
						<FaHome /> Home
					</Link>
					<a href="#solutions" className="hover:text-blue-600 flex items-center gap-1">
						<FaTools /> Solutions
					</a>
					<a href="#community" className="hover:text-blue-600 flex items-center gap-1">
						<FaUsers /> Community
					</a>
					<a href="#about" className="hover:text-blue-600 flex items-center gap-1">
						<FaInfoCircle /> About
					</a>
				</div>
				<div>
					<Link to="/login" className="btn btn-primary flex items-center gap-1">
						<FaSignInAlt /> Login
					</Link>
				</div>
			</nav>

			{/* Inline home cards */}
			<div className="container" style={{marginTop: 24}}>
				<div className="card fade-in">
					<div className="header">
						<h1>Welcome to CityConnect</h1>
						<p>Your gateway to transparent civic engagement and issue resolution</p>
					</div>

					<div className="stats-grid">
						<div className="stat-card">
							<div className="stat-icon" style={{color: '#1e40af', fontSize: '2.5rem', marginBottom: '16px'}}>
								<FiFileText />
							</div>
							<div className="stat-label">Report New Issue</div>
							<p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>File a complaint about civic problems in your area</p>
							<Link className="btn btn-primary" to="/citizen/report">
								<FiPlus style={{marginRight: '8px'}} />
								Start Report
							</Link>
						</div>
						<div className="stat-card">
							<div className="stat-icon" style={{color: '#059669', fontSize: '2.5rem', marginBottom: '16px'}}>
								<FiBarChart2 />
							</div>
							<div className="stat-label">Track Status</div>
							<p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>Monitor progress of your submitted complaints</p>
							<Link className="btn btn-primary" to="/citizen/track">
								<FiTrendingUp style={{marginRight: '8px'}} />
								View Status
							</Link>
						</div>
						<div className="stat-card">
							<div className="stat-icon" style={{color: '#1e40af', fontSize: '2.5rem', marginBottom: '16px'}}>
								<FiAward />
							</div>
							<div className="stat-label">Community</div>
							<p style={{color: '#6b7280', fontSize: '0.9rem', margin: '8px 0 16px'}}>See top contributors and department performance</p>
							<Link className="btn btn-primary" to="/citizen/leaderboard">
								<FiUsersOutline style={{marginRight: '8px'}} />
								View Rankings
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
