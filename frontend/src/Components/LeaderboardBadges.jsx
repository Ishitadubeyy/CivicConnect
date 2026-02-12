import React, { useState } from 'react';
import { FiAward, FiTrendingUp, FiUsers, FiBarChart2 } from 'react-icons/fi';

const mockTopCitizens = [
	{ rank: 1, name: 'Rajesh Kumar', block: 'Block A', points: 150, resolved: 8, upvotes: 45, streak: 7, tier: 'gold' },
	{ rank: 2, name: 'Priya Sharma', block: 'Block B', points: 120, resolved: 6, upvotes: 32, streak: 5, tier: 'silver' },
	{ rank: 3, name: 'Amit Patel', block: 'Block C', points: 98, resolved: 5, upvotes: 28, streak: 3, tier: 'bronze' },
	{ rank: 4, name: 'Sunita Devi', block: 'Block D', points: 95, resolved: 4, upvotes: 25, streak: 2, tier: 'silver' },
	{ rank: 5, name: 'Mohammad Ali', block: 'Block E', points: 78, resolved: 3, upvotes: 18, streak: 1, tier: 'bronze' }
];

const mockWards = [
	{ rank: 1, name: 'Ward 12 – Green Valley', lead: 'Vikram Singh', residents: 5000, rating: 4.8, resolved: 45, avgResponseDays: 2.3, score: 92 },
	{ rank: 2, name: 'Ward 8 – Sunrise Colony', lead: 'Anita Mehta', residents: 4800, rating: 4.6, resolved: 42, avgResponseDays: 2.8, score: 88 },
	{ rank: 3, name: 'Ward 15 – Heritage Area', lead: 'Ravi Chandra', residents: 4200, rating: 4.2, resolved: 35, avgResponseDays: 3.5, score: 75 }
];

const mockBadges = [
	{ id: 'first', title: 'First Reporter', rarity: 'COMMON', earnedOn: '2024-01-15', earned: true, icon: '🏆' },
	{ id: 'hero', title: 'Community Hero', rarity: 'RARE', earnedOn: '2024-02-01', earned: true, icon: '🧑‍🤝‍🧑' },
	{ id: 'quality', title: 'Quality Contributor', rarity: 'RARE', earnedOn: '2024-02-10', earned: true, icon: '⭐' },
	{ id: 'speed', title: 'Speed Demon', rarity: 'EPIC', earnedOn: null, earned: false, progress: 75, icon: '⚡' },
	{ id: 'env', title: 'Environmental Guardian', rarity: 'RARE', earnedOn: null, earned: false, progress: 60, icon: '🌱' },
	{ id: 'champ', title: 'Monthly Champion', rarity: 'LEGENDARY', earnedOn: null, earned: false, progress: 20, icon: '👑' }
];

function TierBadge({ tier }) {
	const label = tier === 'gold' ? 'GOLD' : tier === 'silver' ? 'SILVER' : 'BRONZE';
	const className = tier === 'gold' ? 'badge badge-gold' : tier === 'silver' ? 'badge badge-silver' : 'badge badge-bronze';
	return <span className={className}>{label}</span>;
}

function LightPill({ children }) {
	return (
		<span style={{
			padding: '6px 10px',
			borderRadius: 999,
			border: '1px solid #e5e7eb',
			background: '#ffffff',
			fontSize: '0.9rem',
			color: '#374151'
		}}>{children}</span>
	);
}

export default function LeaderboardBadges() {
	const [tab, setTab] = useState('citizens');

	return (
		<div className="container">
			<div className="card fade-in">
				<div className="header">
					<h1><span role="img" aria-label="trophy">🏆</span> Leaderboard & Achievements</h1>
					<p>Recognize outstanding community contributors</p>
				</div>

				{/* Summary strip */}
				<div className="stats-grid" style={{marginBottom: 20}}>
					<div className="stat-card">
						<div className="stat-number">#1</div>
						<div className="stat-label">Current Rank</div>
					</div>
					<div className="stat-card">
						<div className="stat-number">150</div>
						<div className="stat-label">Total Score</div>
					</div>
					<div className="stat-card">
						<div className="stat-number">3</div>
						<div className="stat-label">Badges Earned</div>
					</div>
					<div className="stat-card">
						<div className="stat-number">8</div>
						<div className="stat-label">Issues Resolved</div>
					</div>
				</div>

				{/* Tabs */}
				<div className="flex gap-10 mb-20">
					<button className={tab === 'citizens' ? 'btn btn-primary' : 'btn btn-secondary'} onClick={() => setTab('citizens')}><FiUsers /> Citizens Leaderboard</button>
					<button className={tab === 'wards' ? 'btn btn-primary' : 'btn btn-secondary'} onClick={() => setTab('wards')}><FiTrendingUp /> Ward Performance</button>
					<button className={tab === 'badges' ? 'btn btn-primary' : 'btn btn-secondary'} onClick={() => setTab('badges')}><FiAward /> My Badges</button>
				</div>

				{/* Citizens Leaderboard */}
				{tab === 'citizens' && (
					<div className="card" style={{padding: 16}}>
						<h3 style={{marginBottom: 12}}>Top Citizens Contributors</h3>
						{mockTopCitizens.map((u) => (
							<div key={u.rank} className="leaderboard-item">
								<div className="rank">#{u.rank}</div>
								<div className="user-info">
									<div style={{display: 'flex', alignItems: 'center', gap: 10}}>
										<strong>{u.name}</strong>
										<TierBadge tier={u.tier} />
									</div>
									<div className="user-score">{u.block} • {u.points} points • {u.resolved} resolved • {u.upvotes} upvotes • {u.streak} day streak</div>
								</div>
								<div>
									<button className="btn btn-secondary" style={{minWidth: 'auto', padding: '8px 12px'}}>View Profile</button>
								</div>
							</div>
						))}
					</div>
				)}

				{/* Ward Performance */}
				{tab === 'wards' && (
					<div className="card" style={{padding: 16}}>
						<h3 style={{marginBottom: 12}}>Ward Performance Rankings</h3>
						{mockWards.map((w) => (
							<div key={w.rank} className="leaderboard-item">
								<div className="rank">#{w.rank}</div>
								<div className="user-info">
									<strong>{w.name}</strong>
									<div className="user-score">👤 {w.lead} • 🧑‍🤝‍🧑 {w.residents.toLocaleString()} residents • ⭐ {w.rating} rating</div>
									<div className="user-score">✅ {w.resolved} resolved • ⏱ {w.avgResponseDays} days avg response • 📊 {w.score}/100 score</div>
								</div>
								<div>
									<button className="btn btn-secondary" style={{minWidth: 'auto', padding: '8px 12px'}}><FiBarChart2 /> View Stats</button>
								</div>
							</div>
						))}
					</div>
				)}

				{/* My Badges */}
				{tab === 'badges' && (
					<div className="card" style={{padding: 16}}>
						<h3 style={{marginBottom: 16}}>Your Achievement Badges</h3>
						<div className="card-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))'}}>
							{mockBadges.map((b) => (
								<div key={b.id} className="card" style={{padding: 16, borderRadius: 12}}>
									<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
										<div style={{fontSize: '28px'}}>{b.icon}</div>
										<LightPill>{b.rarity}</LightPill>
									</div>
									<div style={{marginTop: 10}}>
										<strong>{b.title}</strong>
										<div className="user-score" style={{marginTop: 6}}>
											{b.earned ? (
												<span>✅ Earned on {b.earnedOn}</span>
											) : (
												<span>🔒 Not Earned Yet</span>
											)}
										</div>
										{!b.earned && (
											<div className="progress-bar" style={{marginTop: 10}}>
												<div className="progress-fill" style={{width: `${b.progress || 0}%`}} />
											</div>
										)}
									</div>
								</div>
							))}
						</div>
					</div>
				)}

			</div>
		</div>
	);
}
