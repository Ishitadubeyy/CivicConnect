import React from 'react';
import './styles.css';

const ComplaintDetails = () => {
  // Mock ticket for demo view
  const ticket = {
    id: 'CC2024ABC123',
    title: 'Pothole on Main Street',
    category: 'roads',
    status: 'in-progress',
    priority: 'high',
    createdAt: '2024-02-01 10:24',
    updatedAt: '2024-02-02 16:05',
    department: 'Roads & Transport',
    officer: 'John Doe',
    location: 'Main Street, Ward 12',
    description: 'Large pothole blocking one lane; risk of accidents',
    attachments: ['photo_1.jpg', 'photo_2.jpg'],
    updates: [
      { ts: '2024-02-01 10:24', text: 'Complaint submitted', side: 'citizen' },
      { ts: '2024-02-01 12:10', text: 'Acknowledged by department', side: 'authority' },
      { ts: '2024-02-02 09:00', text: 'Assigned to field team', side: 'authority' },
      { ts: '2024-02-02 16:05', text: 'Work started at site', side: 'authority' }
    ]
  };

  const statusClass = {
    'pending': 'status-pending',
    'in-progress': 'status-in-progress',
    'resolved': 'status-resolved',
    'escalated': 'status-escalated'
  }[ticket.status] || 'status-pending';

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>Ticket #{ticket.id}</h1>
          <p>Detailed timeline and actions</p>
        </div>

        <div className="card-grid" style={{gridTemplateColumns: '2fr 1fr'}}>
          <div>
            <div className="flex gap-15 mb-20">
              <div className={`status-badge ${statusClass}`}>{ticket.status.toUpperCase()}</div>
              <div style={{
                padding: '6px 14px', borderRadius: '16px', fontWeight: 700,
                background: '#dc354520', color: '#dc3545'
              }}>HIGH PRIORITY</div>
            </div>

            <h3 style={{marginTop: 0}}>{ticket.title}</h3>
            <div style={{color: '#666', fontSize: '0.95rem'}}>
              📍 {ticket.location} • 🏛️ {ticket.department} • 👤 {ticket.officer}
            </div>

            <div className="mt-20">
              <h4>Description</h4>
              <p style={{background:'#f8f9fa', padding:'15px', borderRadius:'12px'}}>{ticket.description}</p>
            </div>

            <div className="mt-20">
              <h4>Timeline</h4>
              {ticket.updates.map((u, i) => (
                <div key={i} className="leaderboard-item" style={{
                  alignItems: 'flex-start', background: 'white', marginBottom: '12px'
                }}>
                  <div style={{fontSize: '1.2rem'}}>{u.side === 'citizen' ? '🧑' : '🏛️'}</div>
                  <div style={{marginLeft: '10px'}}>
                    <div style={{fontWeight: 600}}>{u.text}</div>
                    <small style={{color:'#666'}}>{u.ts}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-15 mt-20">
              <button className="btn btn-secondary">➕ Add Follow-up</button>
              <button className="btn btn-warning">🚨 Escalate</button>
              <button className="btn btn-success">✅ Close Ticket</button>
            </div>
          </div>

          <div>
            <div className="stat-card" style={{textAlign:'left'}}>
              <div className="stat-label">Created</div>
              <div style={{fontWeight:600, marginBottom:10}}>{ticket.createdAt}</div>
              <div className="stat-label">Last Updated</div>
              <div style={{fontWeight:600}}>{ticket.updatedAt}</div>
            </div>

            <div className="card mt-20" style={{padding:'15px'}}>
              <h4 style={{marginTop:0}}>Attachments ({ticket.attachments.length})</h4>
              {ticket.attachments.map((a, i) => (
                <div key={i} style={{
                  padding:'10px', background:'#f8f9fa', borderRadius:'8px', marginBottom:'8px', fontSize:'0.9rem'
                }}>🖼️ {a}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;


