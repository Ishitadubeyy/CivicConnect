import React, { useState, useEffect } from 'react';
import './styles.css';

const ComplaintTracker = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [searchId, setSearchId] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    // Mock data - in real app, this would come from API
    const mockComplaints = [
      {
        id: 'CC2024001',
        title: 'Pothole on Main Street',
        category: 'roads',
        status: 'in-progress',
        priority: 'high',
        submittedDate: '2024-01-15',
        lastUpdated: '2024-01-20',
        location: 'Main Street, Block A',
        description: 'Large pothole causing traffic issues',
        escalationLevel: 1,
        daysUntilEscalation: 3,
        assignedOfficer: 'Ward Officer - John Doe',
        updates: [
          { date: '2024-01-15', status: 'submitted', message: 'Complaint registered successfully' },
          { date: '2024-01-16', status: 'verified', message: 'Issue verified by field inspector' },
          { date: '2024-01-18', status: 'assigned', message: 'Assigned to maintenance team' },
          { date: '2024-01-20', status: 'in-progress', message: 'Work commenced on site' }
        ],
        upvotes: 23,
        supportingReports: 5
      },
      {
        id: 'CC2024002',
        title: 'Water supply disruption',
        category: 'water',
        status: 'escalated',
        priority: 'high',
        submittedDate: '2024-01-10',
        lastUpdated: '2024-01-22',
        location: 'Residential Area, Block B',
        description: 'No water supply for 3 days',
        escalationLevel: 2,
        daysUntilEscalation: 0,
        assignedOfficer: 'Zonal Engineer - Jane Smith',
        updates: [
          { date: '2024-01-10', status: 'submitted', message: 'Complaint registered' },
          { date: '2024-01-12', status: 'pending', message: 'Pending ward officer response' },
          { date: '2024-01-17', status: 'escalated', message: 'Escalated to higher authority due to delay' },
          { date: '2024-01-22', status: 'escalated', message: 'Under review by zonal engineer' }
        ],
        upvotes: 45,
        supportingReports: 12
      },
      {
        id: 'CC2024003',
        title: 'Streetlight not working',
        category: 'electricity',
        status: 'resolved',
        priority: 'medium',
        submittedDate: '2024-01-05',
        lastUpdated: '2024-01-14',
        location: 'Park Road, Block C',
        description: 'Streetlight has been non-functional for a week',
        escalationLevel: 0,
        daysUntilEscalation: null,
        assignedOfficer: 'Electrical Supervisor - Mike Wilson',
        updates: [
          { date: '2024-01-05', status: 'submitted', message: 'Complaint registered' },
          { date: '2024-01-07', status: 'assigned', message: 'Assigned to electrical team' },
          { date: '2024-01-12', status: 'in-progress', message: 'Technician dispatched' },
          { date: '2024-01-14', status: 'resolved', message: 'Streetlight repaired and functional' }
        ],
        upvotes: 8,
        supportingReports: 2
      }
    ];
    setComplaints(mockComplaints);
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      'pending': 'status-pending',
      'in-progress': 'status-in-progress',
      'resolved': 'status-resolved',
      'escalated': 'status-escalated'
    };
    return colors[status] || 'status-pending';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'pending': '⏳',
      'in-progress': '🔄',
      'resolved': '✅',
      'escalated': '🚨'
    };
    return icons[status] || '📋';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'roads': '🛣️',
      'water': '💧',
      'garbage': '🗑️',
      'electricity': '⚡',
      'healthcare': '🏥',
      'education': '🎓',
      'other': '📋'
    };
    return icons[category] || '📋';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'low': '#28a745',
      'medium': '#ffc107',
      'high': '#dc3545'
    };
    return colors[priority] || '#6c757d';
  };

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.id.toLowerCase().includes(searchId.toLowerCase()) ||
                         complaint.title.toLowerCase().includes(searchId.toLowerCase());
    const matchesStatus = filterStatus === 'all' || complaint.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleComplaintClick = (complaint) => {
    setSelectedComplaint(complaint);
  };

  const closeModal = () => {
    setSelectedComplaint(null);
  };

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>📊 Track Complaints</h1>
          <p>Monitor your submitted complaints and their progress</p>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-15 mb-20">
          <div className="form-group" style={{flex: 1, marginBottom: 0}}>
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by Issue ID or title..."
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </div>
          <div className="form-group" style={{minWidth: '200px', marginBottom: 0}}>
            <select
              className="form-control form-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="escalated">Escalated</option>
            </select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{complaints.length}</div>
            <div className="stat-label">Total Complaints</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{complaints.filter(c => c.status === 'pending').length}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{complaints.filter(c => c.status === 'in-progress').length}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{complaints.filter(c => c.status === 'resolved').length}</div>
            <div className="stat-label">Resolved</div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="card-grid">
          {filteredComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="card"
              style={{cursor: 'pointer', padding: '20px'}}
              onClick={() => handleComplaintClick(complaint)}
            >
              <div className="flex flex-between align-center mb-20">
                <div className="flex align-center gap-10">
                  <span style={{fontSize: '1.5rem'}}>{getCategoryIcon(complaint.category)}</span>
                  <div>
                    <h3 style={{fontSize: '1.1rem', margin: 0}}>{complaint.title}</h3>
                    <small style={{color: '#666'}}>ID: {complaint.id}</small>
                  </div>
                </div>
                <div className={`status-badge ${getStatusColor(complaint.status)}`}>
                  {getStatusIcon(complaint.status)} {complaint.status.toUpperCase()}
                </div>
              </div>

              <div className="mb-20">
                <div style={{fontSize: '0.9rem', color: '#666', marginBottom: '5px'}}>
                  📍 {complaint.location}
                </div>
                <div style={{fontSize: '0.9rem', color: '#666'}}>
                  📅 Submitted: {complaint.submittedDate} | Updated: {complaint.lastUpdated}
                </div>
              </div>

              <div className="flex flex-between align-center">
                <div className="flex align-center gap-15">
                  <div style={{
                    padding: '2px 8px',
                    borderRadius: '10px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    backgroundColor: getPriorityColor(complaint.priority) + '20',
                    color: getPriorityColor(complaint.priority)
                  }}>
                    {complaint.priority.toUpperCase()} PRIORITY
                  </div>
                  <div style={{fontSize: '0.85rem', color: '#666'}}>
                    👍 {complaint.upvotes} | 📊 {complaint.supportingReports} reports
                  </div>
                </div>
                
                {complaint.status !== 'resolved' && complaint.daysUntilEscalation !== null && (
                  <div style={{
                    fontSize: '0.8rem',
                    color: complaint.daysUntilEscalation <= 1 ? '#dc3545' : '#ffc107',
                    fontWeight: '600'
                  }}>
                    {complaint.daysUntilEscalation === 0 ? 
                      '🚨 ESCALATED' : 
                      `⏰ ${complaint.daysUntilEscalation} days to escalate`
                    }
                  </div>
                )}
              </div>

              {complaint.escalationLevel > 0 && (
                <div className="alert alert-warning mt-20" style={{padding: '10px', margin: 0}}>
                  🚨 Escalation Level {complaint.escalationLevel} - Assigned to: {complaint.assignedOfficer}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredComplaints.length === 0 && (
          <div className="text-center" style={{padding: '40px', color: '#666'}}>
            <h3>📭 No complaints found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Detailed View Modal */}
      {selectedComplaint && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-between align-center mb-20">
              <h2>{selectedComplaint.title}</h2>
              <button className="btn btn-secondary" onClick={closeModal}>❌ Close</button>
            </div>

            <div className="flex gap-20 mb-20">
              <div className={`status-badge ${getStatusColor(selectedComplaint.status)}`}>
                {getStatusIcon(selectedComplaint.status)} {selectedComplaint.status.toUpperCase()}
              </div>
              <div style={{
                padding: '5px 15px',
                borderRadius: '15px',
                fontSize: '0.9rem',
                fontWeight: '600',
                backgroundColor: getPriorityColor(selectedComplaint.priority) + '20',
                color: getPriorityColor(selectedComplaint.priority)
              }}>
                {selectedComplaint.priority.toUpperCase()} PRIORITY
              </div>
            </div>

            <div className="mb-20">
              <strong>Issue ID:</strong> {selectedComplaint.id}<br/>
              <strong>Category:</strong> {getCategoryIcon(selectedComplaint.category)} {selectedComplaint.category}<br/>
              <strong>Location:</strong> 📍 {selectedComplaint.location}<br/>
              <strong>Assigned Officer:</strong> {selectedComplaint.assignedOfficer}
            </div>

            <div className="mb-20">
              <h4>Description:</h4>
              <p>{selectedComplaint.description}</p>
            </div>

            <div className="mb-20">
              <h4>Community Support:</h4>
              <div className="flex gap-20">
                <div>👍 <strong>{selectedComplaint.upvotes}</strong> upvotes</div>
                <div>📊 <strong>{selectedComplaint.supportingReports}</strong> similar reports</div>
              </div>
            </div>

            <div>
              <h4>Progress Timeline:</h4>
              {selectedComplaint.updates.map((update, index) => (
                <div key={index} className="flex gap-15 align-center" style={{marginBottom: '15px'}}>
                  <div className={`status-badge ${getStatusColor(update.status)}`} style={{minWidth: 'fit-content'}}>
                    {getStatusIcon(update.status)}
                  </div>
                  <div>
                    <div style={{fontWeight: '600'}}>{update.message}</div>
                    <small style={{color: '#666'}}>{update.date}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-15 mt-20">
              <button className="btn btn-primary">👍 Upvote Issue</button>
              <button className="btn btn-secondary">📞 Contact Officer</button>
              <button className="btn btn-warning">🚨 Request Escalation</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplaintTracker;
