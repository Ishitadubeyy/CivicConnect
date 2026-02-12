import React, { useState } from 'react';
import { FiEye, FiAlertTriangle, FiMapPin, FiCalendar } from 'react-icons/fi';
import './styles.css';

const MyComplaints = () => {
  const [status, setStatus] = useState('all');
  const data = [
    { id: 'CC2024001', title: 'Pothole on Main Street', status: 'in-progress', department: 'Roads', date: '2024-02-01' },
    { id: 'CC2024002', title: 'Water supply disruption', status: 'escalated', department: 'Water', date: '2024-01-28' },
    { id: 'CC2024003', title: 'Streetlight not working', status: 'resolved', department: 'Electric', date: '2024-01-20' }
  ];
  const filtered = data.filter(d => status === 'all' || d.status === status);

  const color = (s) => ({
    'pending':'status-pending', 'in-progress':'status-in-progress', 'resolved':'status-resolved', 'escalated':'status-escalated'
  }[s] || 'status-pending');

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>My Complaints</h1>
          <p>View history, statuses, and ratings</p>
        </div>

        <div className="flex gap-15 mb-20">
          <select className="form-control form-select" style={{maxWidth:'220px'}} value={status} onChange={(e)=>setStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="escalated">Escalated</option>
          </select>
        </div>

        <div className="card-grid" style={{gridTemplateColumns: '1fr'}}>
          {filtered.map((c)=> (
            <div key={c.id} className="card" style={{padding:'20px', marginBottom: '16px'}}>
              <div className="flex flex-between align-center mb-16">
                <div>
                  <h3 style={{margin:'0 0 4px 0', fontSize: '1.1rem', color: '#1f2937'}}>{c.title}</h3>
                  <div style={{fontSize: '0.9rem', color: '#6b7280'}}>
                    ID: {c.id} • <FiCalendar style={{marginRight: '4px'}} />{c.date} • {c.department}
                  </div>
                </div>
                <div className={`status-badge ${color(c.status)}`}>{c.status.toUpperCase()}</div>
              </div>
              <div className="flex gap-10">
                <button className="btn btn-secondary" style={{fontSize: '0.9rem', padding: '8px 16px'}}>
                  <FiEye style={{marginRight: '6px'}} />View
                </button>
                <button className="btn btn-warning" style={{fontSize: '0.9rem', padding: '8px 16px'}}>
                  <FiAlertTriangle style={{marginRight: '6px'}} />Escalate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyComplaints;


