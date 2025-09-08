import React, { useState, useEffect } from 'react';
import './styles.css';

const LeaderboardBadges = () => {
  const [activeTab, setActiveTab] = useState('citizens');
  const [timeFilter, setTimeFilter] = useState('month');
  const [leaderboardData, setLeaderboardData] = useState({});
  const [userBadges, setUserBadges] = useState([]);
  const [selectedBadge, setSelectedBadge] = useState(null);

  useEffect(() => {
    // Mock leaderboard data
    const mockData = {
      citizens: [
        {
          id: 1,
          name: 'Rajesh Kumar',
          score: 150,
          badge: 'gold',
          complaintsSubmitted: 12,
          issuesResolved: 8,
          upvotesReceived: 45,
          streak: 7,
          location: 'Block A',
          joinDate: '2024-01-01',
          achievements: ['First Reporter', 'Community Hero', 'Quality Contributor']
        },
        {
          id: 2,
          name: 'Priya Sharma',
          score: 135,
          badge: 'gold',
          complaintsSubmitted: 10,
          issuesResolved: 7,
          upvotesReceived: 38,
          streak: 5,
          location: 'Block B',
          joinDate: '2024-01-05',
          achievements: ['Active Citizen', 'Problem Solver']
        },
        {
          id: 3,
          name: 'Amit Patel',
          score: 120,
          badge: 'silver',
          complaintsSubmitted: 8,
          issuesResolved: 6,
          upvotesReceived: 32,
          streak: 3,
          location: 'Block C',
          joinDate: '2024-01-10',
          achievements: ['Consistent Reporter']
        },
        {
          id: 4,
          name: 'Sunita Devi',
          score: 95,
          badge: 'silver',
          complaintsSubmitted: 6,
          issuesResolved: 4,
          upvotesReceived: 25,
          streak: 2,
          location: 'Block D',
          joinDate: '2024-01-15',
          achievements: ['New Contributor']
        },
        {
          id: 5,
          name: 'Mohammad Ali',
          score: 78,
          badge: 'bronze',
          complaintsSubmitted: 5,
          issuesResolved: 3,
          upvotesReceived: 18,
          streak: 1,
          location: 'Block E',
          joinDate: '2024-01-20',
          achievements: ['First Timer']
        }
      ],
      wards: [
        {
          id: 1,
          name: 'Ward 12 - Green Valley',
          score: 92,
          badge: 'gold',
          issuesResolved: 45,
          responseTime: '2.3 days',
          satisfaction: '4.8/5',
          officer: 'Vikram Singh',
          population: 5000,
          achievements: ['Fastest Response', 'Cleanest Ward', 'Best Maintenance']
        },
        {
          id: 2,
          name: 'Ward 8 - Sunrise Colony',
          score: 88,
          badge: 'gold',
          issuesResolved: 42,
          responseTime: '2.8 days',
          satisfaction: '4.6/5',
          officer: 'Anita Mehta',
          population: 4800,
          achievements: ['Citizen Favorite', 'Innovation Award']
        },
        {
          id: 3,
          name: 'Ward 15 - Heritage Area',
          score: 75,
          badge: 'silver',
          issuesResolved: 35,
          responseTime: '3.5 days',
          satisfaction: '4.2/5',
          officer: 'Ravi Chandra',
          population: 4200,
          achievements: ['Heritage Preserver']
        }
      ]
    };

    setLeaderboardData(mockData);

    // Mock user badges
    const mockBadges = [
      {
        id: 1,
        name: 'First Reporter',
        description: 'Submitted your first complaint',
        icon: '🏆',
        earned: true,
        earnedDate: '2024-01-15',
        rarity: 'common'
      },
      {
        id: 2,
        name: 'Community Hero',
        description: 'Helped resolve 10+ community issues',
        icon: '🦸',
        earned: true,
        earnedDate: '2024-02-01',
        rarity: 'rare'
      },
      {
        id: 3,
        name: 'Quality Contributor',
        description: 'Received 50+ upvotes on your reports',
        icon: '⭐',
        earned: true,
        earnedDate: '2024-02-10',
        rarity: 'rare'
      },
      {
        id: 4,
        name: 'Speed Demon',
        description: 'Report issues within 1 hour of occurrence',
        icon: '⚡',
        earned: false,
        earnedDate: null,
        rarity: 'epic',
        progress: 75
      },
      {
        id: 5,
        name: 'Environmental Guardian',
        description: 'Report 25+ environmental issues',
        icon: '🌱',
        earned: false,
        earnedDate: null,
        rarity: 'rare',
        progress: 60
      },
      {
        id: 6,
        name: 'Monthly Champion',
        description: 'Top contributor of the month',
        icon: '👑',
        earned: false,
        earnedDate: null,
        rarity: 'legendary',
        progress: 20
      }
    ];

    setUserBadges(mockBadges);
  }, []);

  const getBadgeClass = (badge) => {
    const classes = {
      'gold': 'badge-gold',
      'silver': 'badge-silver',
      'bronze': 'badge-bronze'
    };
    return classes[badge] || 'badge-bronze';
  };

  const getRarityColor = (rarity) => {
    const colors = {
      'common': '#6c757d',
      'rare': '#007bff',
      'epic': '#6f42c1',
      'legendary': '#fd7e14'
    };
    return colors[rarity] || '#6c757d';
  };

  const getCurrentUserRank = () => {
    const currentUser = leaderboardData.citizens?.find(citizen => citizen.name === 'Rajesh Kumar');
    return currentUser ? leaderboardData.citizens.indexOf(currentUser) + 1 : null;
  };

  const closeBadgeModal = () => {
    setSelectedBadge(null);
  };

  const BadgeDetailsModal = ({ badge, onClose }) => (
    <div className="modal-overlay">
      <div className="modal fade-in">
        <div className="text-center">
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>{badge.icon}</div>
          <h2 style={{ color: getRarityColor(badge.rarity) }}>{badge.name}</h2>
          <div style={{
            color: '#666',
            fontSize: '1rem',
            marginBottom: '20px'
          }}>
            {badge.description}
          </div>
          <p style={{
            fontSize: '0.9rem',
            color: '#888'
          }}>
            **Rarity:** <span style={{ color: getRarityColor(badge.rarity) }}>{badge.rarity.toUpperCase()}</span>
          </p>
          {badge.earned ? (
            <p style={{ color: '#28a745' }}>
              **Earned On:** {badge.earnedDate}
            </p>
          ) : (
            <>
              <p style={{ color: '#dc3545' }}>
                **Status:** Not Earned Yet
              </p>
              <div className="progress-bar" style={{ margin: '10px auto', maxWidth: '80%' }}>
                <div className="progress-fill" style={{ width: `${badge.progress}%` }}></div>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                {badge.progress}% complete
              </p>
            </>
          )}
          <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '20px' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <React.Fragment>
      <div className="container">
        <div className="card fade-in">
          <div className="header">
            <h1>🏆 Leaderboard & Achievements</h1>
            <p>Recognize outstanding community contributors</p>
          </div>

          {/* User Progress Summary */}
          <div className="card" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', marginBottom: '30px'}}>
            <div className="text-center">
              <h3 style={{color: 'white', marginBottom: '10px'}}>Your Community Impact</h3>
              <div className="stats-grid" style={{gridTemplateColumns: 'repeat(4, 1fr)'}}>
                <div>
                  <div className="stat-number" style={{color: 'white', fontSize: '2rem'}}>#{getCurrentUserRank() || '?'}</div>
                  <div style={{color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem'}}>Current Rank</div>
                </div>
                <div>
                  <div className="stat-number" style={{color: 'white', fontSize: '2rem'}}>150</div>
                  <div style={{color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem'}}>Total Score</div>
                </div>
                <div>
                  <div className="stat-number" style={{color: 'white', fontSize: '2rem'}}>3</div>
                  <div style={{color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem'}}>Badges Earned</div>
                </div>
                <div>
                  <div className="stat-number" style={{color: 'white', fontSize: '2rem'}}>8</div>
                  <div style={{color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem'}}>Issues Resolved</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-15 mb-20">
            <button
              className={`btn ${activeTab === 'citizens' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('citizens')}
            >
              👥 Citizens Leaderboard
            </button>
            <button
              className={`btn ${activeTab === 'wards' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('wards')}
            >
              🏛️ Ward Performance
            </button>
            <button
              className={`btn ${activeTab === 'badges' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('badges')}
            >
              🏅 My Badges
            </button>
          </div>

          {/* Time Filter */}
          <div className="flex gap-10 mb-20">
            <select
              className="form-control form-select"
              style={{maxWidth: '200px'}}
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
            >
              <option value="week">📅 This Week</option>
              <option value="month">📅 This Month</option>
              <option value="quarter">📅 This Quarter</option>
              <option value="year">📅 This Year</option>
              <option value="all">📅 All Time</option>
            </select>
          </div>

          {/* Citizens Leaderboard */}
          {activeTab === 'citizens' && (
            <div className="slide-in">
              <h3 style={{marginBottom: '20px'}}>🌟 Top Citizens Contributors</h3>
              {leaderboardData.citizens?.map((citizen, index) => (
                <div key={citizen.id} className="leaderboard-item">
                  <div className="rank">#{index + 1}</div>
                  <div style={{minWidth: '60px', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem'}}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                    </div>
                    <div className={`badge ${getBadgeClass(citizen.badge)}`} style={{fontSize: '0.7rem', padding: '2px 6px'}}>
                      {citizen.badge.toUpperCase()}
                    </div>
                  </div>
                  <div className="user-info">
                    <div className="user-name">{citizen.name}</div>
                    <div className="user-score">
                      📍 {citizen.location} | 📊 {citizen.score} points | 🔥 {citizen.streak} day streak
                    </div>
                    <div style={{fontSize: '0.8rem', color: '#666', marginTop: '3px'}}>
                      📝 {citizen.complaintsSubmitted} reports • ✅ {citizen.issuesResolved} resolved • 👍 {citizen.upvotesReceived} upvotes
                    </div>
                    <div style={{fontSize: '0.75rem', color: '#888', marginTop: '2px'}}>
                      🏆 {citizen.achievements.join(' • ')}
                    </div>
                  </div>
                  <div className="flex flex-center">
                    <button className="btn btn-secondary" style={{fontSize: '0.8rem', padding: '6px 12px'}}>
                      👀 View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Ward Performance */}
          {activeTab === 'wards' && (
            <div className="slide-in">
              <h3 style={{marginBottom: '20px'}}>🏛️ Ward Performance Rankings</h3>
              {leaderboardData.wards?.map((ward, index) => (
                <div key={ward.id} className="leaderboard-item">
                  <div className="rank">#{index + 1}</div>
                  <div style={{minWidth: '60px', textAlign: 'center'}}>
                    <div style={{fontSize: '2rem'}}>
                      {index === 0 ? '🏆' : index === 1 ? '🥈' : '🥉'}
                    </div>
                    <div className={`badge ${getBadgeClass(ward.badge)}`} style={{fontSize: '0.7rem', padding: '2px 6px'}}>
                      {ward.badge.toUpperCase()}
                    </div>
                  </div>
                  <div className="user-info">
                    <div className="user-name">{ward.name}</div>
                    <div className="user-score">
                      👤 {ward.officer} | 👥 {ward.population.toLocaleString()} residents | ⭐ {ward.satisfaction} rating
                    </div>
                    <div style={{fontSize: '0.8rem', color: '#666', marginTop: '3px'}}>
                      ✅ {ward.issuesResolved} resolved • ⏱️ {ward.responseTime} avg response • 📊 {ward.score}/100 score
                    </div>
                    <div style={{fontSize: '0.75rem', color: '#888', marginTop: '2px'}}>
                      🏅 {ward.achievements.join(' • ')}
                    </div>
                  </div>
                  <div className="flex flex-center">
                    <button className="btn btn-secondary" style={{fontSize: '0.8rem', padding: '6px 12px'}}>
                      📊 View Stats
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Badges Section */}
          {activeTab === 'badges' && (
            <div className="slide-in">
              <h3 style={{marginBottom: '20px'}}>🏅 Your Achievement Badges</h3>
              <div className="card-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'}}>
                {userBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`card ${badge.earned ? '' : 'opacity-60'}`}
                    style={{
                      padding: '20px',
                      cursor: 'pointer',
                      border: badge.earned ? `2px solid ${getRarityColor(badge.rarity)}` : '2px solid #e9ecef',
                      opacity: badge.earned ? 1 : 0.6
                    }}
                    onClick={() => setSelectedBadge(badge)}
                  >
                    <div className="text-center">
                      <div style={{fontSize: '3rem', marginBottom: '10px', filter: badge.earned ? 'none' : 'grayscale(100%)'}}>
                        {badge.icon}
                      </div>
                      <h4 style={{margin: '0 0 8px 0', fontSize: '1.1rem'}}>{badge.name}</h4>
                      <div style={{
                        color: getRarityColor(badge.rarity),
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        marginBottom: '10px'
                      }}>
                        {badge.rarity}
                      </div>
                      <p style={{fontSize: '0.9rem', color: '#666', marginBottom: '15px'}}>
                        {badge.description}
                      </p>
                      
                      {badge.earned ? (
                        <div style={{
                          background: '#28a74520',
                          color: '#28a745',
                          padding: '8px 12px',
                          borderRadius: '20px',
                          fontSize: '0.85rem',
                          fontWeight: '600'
                        }}>
                          ✅ Earned on {badge.earnedDate}
                        </div>
                      ) : (
                        <div>
                          <div style={{
                            background: '#6c757d20',
                            color: '#6c757d',
                            padding: '8px 12px',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            marginBottom: '10px'
                          }}>
                            🔒 Not Earned Yet
                          </div>
                          {badge.progress && (
                            <>
                              <div className="progress-bar">
                                <div className="progress-fill" style={{width: `${badge.progress}%`}}></div>
                              </div>
                              <div style={{fontSize: '0.8rem', color: '#666', marginTop: '5px'}}>
                                {badge.progress}% complete
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Monthly Recognition */}
          {activeTab === 'citizens' && (
            <div className="card mt-40">
              <h3 style={{marginBottom: '20px'}}>👑 Monthly Recognition</h3>
              <div className="monthly-recognition flex flex-center">
                {leaderboardData.citizens?.slice(0, 3).map((citizen, index) => (
                  <div key={index} className="flex-center flex-column monthly-card">
                    <div style={{fontSize: '3rem', marginBottom: '10px'}}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </div>
                    <div className="monthly-name">{citizen.name}</div>
                    <div className="monthly-role" style={{color: '#6c757d', fontSize: '0.8rem'}}>
                      {index === 0 ? 'Monthly Champion' : index === 1 ? 'Runner Up' : 'Third Place'}
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-20">
                <p style={{fontSize: '0.9rem', color: '#888'}}>
                  Winners for this month will be announced on the 1st of next month!
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
      {selectedBadge && <BadgeDetailsModal badge={selectedBadge} onClose={closeBadgeModal} />}
    </React.Fragment>
  );
};

export default LeaderboardBadges;
