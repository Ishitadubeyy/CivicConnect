import React, { useState, useEffect } from 'react';
import './styles.css';

const AuthorityDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('pending');
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    // Mock data - simplified for authority view
    const mockComplaints = [
      {
        id: 'CC2024001',
        title: 'Pothole on Main Street',
        category: 'roads',
        status: 'pending',
        priority: 'high',
        submittedDate: '2024-01-15',
        location: 'Main Street, Block A',
        description: 'Large pothole causing traffic issues and potential accidents',
        citizenName: 'Rajesh Kumar',
        citizenPhone: '+91-9876543210',
        upvotes: 23,
        daysOpen: 7,
        escalationDue: 3,
        images: ['pothole1.jpg', 'pothole2.jpg'],
        coordinates: { lat: 28.6139, lng: 77.2090 }
      },
      {
        id: 'CC2024002',
        title: 'Water supply disruption',
        category: 'water',
        status: 'in-progress',
        priority: 'high',
        submittedDate: '2024-01-10',
        location: 'Residential Area, Block B',
        description: 'Complete water supply failure affecting 50+ households',
        citizenName: 'Priya Sharma',
        citizenPhone: '+91-9876543211',
        upvotes: 45,
        daysOpen: 12,
        escalationDue: 0,
        images: ['water_issue.jpg'],
        coordinates: { lat: 28.6129, lng: 77.2085 },
        assignedTo: 'Maintenance Team Alpha',
        workStarted: '2024-01-18'
      },
      {
        id: 'CC2024003',
        title: 'Garbage not collected',
        category: 'garbage',
        status: 'pending',
        priority: 'medium',
        submittedDate: '2024-01-20',
        location: 'Green Park, Sector 5',
        description: 'Garbage accumulation for past 4 days, creating health hazard',
        citizenName: 'Amit Patel',
        citizenPhone: '+91-9876543212',
        upvotes: 15,
        daysOpen: 2,
        escalationDue: 5,
        images: ['garbage1.jpg'],
        coordinates: { lat: 28.6119, lng: 77.2080 }
      },
      {
        id: 'CC2024004',
        title: 'Streetlight not working',
        category: 'electricity',
        status: 'resolved',
        priority: 'medium',
        submittedDate: '2024-01-05',
        location: 'Park Road, Block C',
        description: 'Multiple streetlights non-functional creating safety issues',
        citizenName: 'Sunita Devi',
        citizenPhone: '+91-9876543213',
        upvotes: 8,
        daysOpen: 0,
        escalationDue: null,
        images: ['streetlight.jpg'],
        coordinates: { lat: 28.6109, lng: 77.2075 },
        resolvedDate: '2024-01-14',
        resolvedBy: 'Electrical Team B'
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
    const matchesPriority = filterPriority === 'all' || complaint.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || complaint.status === filterStatus;
    return matchesPriority && matchesStatus;
  });

  const handleStatusUpdate = (complaintId, newStatus) => {
    setComplaints(complaints.map(complaint => 
      complaint.id === complaintId 
        ? { ...complaint, status: newStatus, lastUpdated: new Date().toISOString().split('T')[0] }
        : complaint
    ));
    
    // Send notification to citizen
    alert(`Status updated to "${newStatus}". Citizen will be notified via SMS.`);
  };

  const handleAssignTeam = (complaintId, team) => {
    setComplaints(complaints.map(complaint => 
      complaint.id === complaintId 
        ? { ...complaint, assignedTo: team, status: 'in-progress' }
        : complaint
    ));
    alert(`Complaint assigned to ${team}. Team will be notified.`);
  };

  const urgentComplaints = complaints.filter(c => c.escalationDue <= 1 && c.status !== 'resolved');
  const highPriorityCount = complaints.filter(c => c.priority === 'high' && c.status !== 'resolved').length;
  const pendingCount = complaints.filter(c => c.status === 'pending').length;
  const resolvedToday = complaints.filter(c => c.status === 'resolved').length;

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <div className="flex flex-between align-center">
            <div>
              <h1>🏛️ Authority Dashboard</h1>
              <p>Manage and respond to citizen complaints</p>
            </div>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowHelp(!showHelp)}
            >
              ❓ Help
            </button>
          </div>
        </div>

        {/* Help Section */}
        {showHelp && (
          <div className="alert alert-info slide-in">
            <h4>📱 Simple 3-Step Process:</h4>
            <ol style={{marginLeft: '20px', marginTop: '10px'}}>
              <li><strong>View:</strong> Click on any complaint to see full details</li>
              <li><strong>Action:</strong> Use "In Progress" or "Resolved" buttons</li>
              <li><strong>Notify:</strong> Citizens get automatic SMS updates</li>
            </ol>
            <p style={{marginTop: '15px'}}>
              <strong>🎥 Video Tutorial:</strong> <a href="#" style={{color: '#667eea'}}>Watch 2-min demo</a>
            </p>
          </div>
        )}

        {/* Urgent Alerts */}
        {urgentComplaints.length > 0 && (
          <div className="alert alert-warning">
            <h4>🚨 Urgent Attention Required!</h4>
            <p>{urgentComplaints.length} complaints nearing escalation deadline:</p>
            <div className="flex gap-10" style={{flexWrap: 'wrap', marginTop: '10px'}}>
              {urgentComplaints.map(complaint => (
                <span key={complaint.id} style={{
                  background: '#fff',
                  padding: '5px 10px',
                  borderRadius: '15px',
                  fontSize: '0.85rem',
                  fontWeight: '600'
                }}>
                  {complaint.id} ({complaint.escalationDue === 0 ? 'TODAY' : `${complaint.escalationDue} days`})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number" style={{color: pendingCount > 10 ? '#dc3545' : '#667eea'}}>
              {pendingCount}
            </div>
            <div className="stat-label">Pending Actions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{color: highPriorityCount > 5 ? '#dc3545' : '#ffc107'}}>
              {highPriorityCount}
            </div>
            <div className="stat-label">High Priority</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{color: '#28a745'}}>
              {resolvedToday}
            </div>
            <div className="stat-label">Resolved</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{complaints.length}</div>
            <div className="stat-label">Total Issues</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-15 mb-20">
          <div className="form-group" style={{minWidth: '150px', marginBottom: 0}}>
            <select
              className="form-control form-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="pending">📋 Pending</option>
              <option value="in-progress">🔄 In Progress</option>
              <option value="resolved">✅ Resolved</option>
              <option value="all">📊 All Status</option>
            </select>
          </div>
          <div className="form-group" style={{minWidth: '150px', marginBottom: 0}}>
            <select
              className="form-control form-select"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="all">All Priority</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
        </div>

        {/* WhatsApp-style Complaint List */}
        <div className="card" style={{padding: '0', background: '#f8f9fa'}}>
          <div style={{padding: '20px', borderBottom: '1px solid #e9ecef', background: 'white'}}>
            <h3 style={{margin: 0, fontSize: '1.2rem'}}>💬 Complaints ({filteredComplaints.length})</h3>
          </div>
          
          {filteredComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="leaderboard-item"
              style={{
                margin: 0,
                borderRadius: 0,
                borderBottom: '1px solid #e9ecef',
                cursor: 'pointer',
                background: complaint.escalationDue <= 1 && complaint.status !== 'resolved' ? '#fff3cd' : 'white'
              }}
              onClick={() => setSelectedComplaint(complaint)}
            >
              <div style={{minWidth: '50px', textAlign: 'center'}}>
                <div style={{fontSize: '1.5rem'}}>{getCategoryIcon(complaint.category)}</div>
                <div style={{
                  fontSize: '0.7rem',
                  fontWeight: '600',
                  color: getPriorityColor(complaint.priority),
                  marginTop: '2px'
                }}>
                  {complaint.priority.toUpperCase()}
                </div>
              </div>
              
              <div style={{flex: 1, paddingLeft: '15px'}}>
                <div className="flex flex-between align-center">
                  <h4 style={{margin: 0, fontSize: '1rem', fontWeight: '600'}}>
                    {complaint.title}
                  </h4>
                  <small style={{color: '#666', fontSize: '0.8rem'}}>
                    {complaint.daysOpen} days ago
                  </small>
                </div>
                
                <div style={{color: '#666', fontSize: '0.85rem', marginTop: '3px'}}>
                  📍 {complaint.location} | 👤 {complaint.citizenName}
                </div>
                
                <div style={{color: '#666', fontSize: '0.8rem', marginTop: '3px'}}>
                  ID: {complaint.id} | 👍 {complaint.upvotes} upvotes
                  {complaint.escalationDue <= 1 && complaint.status !== 'resolved' && (
                    <span style={{color: '#dc3545', fontWeight: '600', marginLeft: '10px'}}>
                      ⚠️ Escalates {complaint.escalationDue === 0 ? 'TODAY' : 'in 1 day'}
                    </span>
                  )}
                </div>
              </div>
              
              <div style={{display: 'flex', flexDirection: 'column', gap: '8px', marginLeft: '15px'}}>
                {complaint.status === 'pending' && (
                  <>
                    <button
                      className="btn btn-primary"
                      style={{fontSize: '0.8rem', padding: '6px 12px'}}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(complaint.id, 'in-progress');
                      }}
                    >
                      🔄 Start Work
                    </button>
                    <button
                      className="btn btn-success"
                      style={{fontSize: '0.8rem', padding: '6px 12px'}}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(complaint.id, 'resolved');
                      }}
                    >
                      ✅ Resolved
                    </button>
                  </>
                )}
                
                {complaint.status === 'in-progress' && (
                  <button
                    className="btn btn-success"
                    style={{fontSize: '0.8rem', padding: '6px 12px'}}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusUpdate(complaint.id, 'resolved');
                    }}
                  >
                    ✅ Mark Resolved
                  </button>
                )}
                
                {complaint.status === 'resolved' && (
                  <div className={`status-badge ${getStatusColor(complaint.status)}`} style={{fontSize: '0.7rem'}}>
                    ✅ RESOLVED
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {filteredComplaints.length === 0 && (
            <div className="text-center" style={{padding: '40px', background: 'white'}}>
              <h3>📭 No complaints to show</h3>
              <p style={{color: '#666'}}>All caught up! Great work.</p>
            </div>
          )}
        </div>
      </div>

      {/* Detailed Complaint Modal */}
      {selectedComplaint && (
        <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
          <div className="modal fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-between align-center mb-20">
              <h2>{selectedComplaint.title}</h2>
              <button className="btn btn-secondary" onClick={() => setSelectedComplaint(null)}>
                ❌ Close
              </button>
            </div>

            <div className="flex gap-20 mb-20">
              <div className={`status-badge ${getStatusColor(selectedComplaint.status)}`}>
                {selectedComplaint.status.toUpperCase()}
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
              {selectedComplaint.escalationDue <= 1 && selectedComplaint.status !== 'resolved' && (
                <div style={{
                  padding: '5px 15px',
                  borderRadius: '15px',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  backgroundColor: '#dc354520',
                  color: '#dc3545'
                }}>
                  ⚠️ URGENT - {selectedComplaint.escalationDue === 0 ? 'ESCALATES TODAY' : '1 DAY LEFT'}
                </div>
              )}
            </div>

            <div className="card-grid" style={{gridTemplateColumns: '1fr 1fr', marginBottom: '20px'}}>
              <div>
                <h4>📋 Complaint Details</h4>
                <p><strong>ID:</strong> {selectedComplaint.id}</p>
                <p><strong>Category:</strong> {getCategoryIcon(selectedComplaint.category)} {selectedComplaint.category}</p>
                <p><strong>Submitted:</strong> {selectedComplaint.submittedDate}</p>
                <p><strong>Days Open:</strong> {selectedComplaint.daysOpen} days</p>
                <p><strong>Location:</strong> 📍 {selectedComplaint.location}</p>
                <p><strong>Community Support:</strong> 👍 {selectedComplaint.upvotes} upvotes</p>
              </div>
              
              <div>
                <h4>👤 Citizen Information</h4>
                <p><strong>Name:</strong> {selectedComplaint.citizenName}</p>
                <p><strong>Phone:</strong> {selectedComplaint.citizenPhone}</p>
                <div className="flex gap-10 mt-20">
                  <button className="btn btn-secondary">📞 Call</button>
                  <button className="btn btn-secondary">💬 SMS</button>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <h4>📝 Description</h4>
              <p style={{background: '#f8f9fa', padding: '15px', borderRadius: '10px'}}>
                {selectedComplaint.description}
              </p>
            </div>

            {selectedComplaint.images && selectedComplaint.images.length > 0 && (
              <div className="mb-20">
                <h4>📸 Attached Images ({selectedComplaint.images.length})</h4>
                <div className="flex gap-10">
                  {selectedComplaint.images.map((image, index) => (
                    <div key={index} style={{
                      padding: '10px',
                      background: '#f8f9fa',
                      borderRadius: '8px',
                      fontSize: '0.85rem'
                    }}>
                      🖼️ {image}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedComplaint.status === 'in-progress' && selectedComplaint.assignedTo && (
              <div className="alert alert-info mb-20">
                <strong>👷 Currently Assigned To:</strong> {selectedComplaint.assignedTo}
                {selectedComplaint.workStarted && (
                  <div style={{marginTop: '5px'}}>
                    <strong>Work Started:</strong> {selectedComplaint.workStarted}
                  </div>
                )}
              </div>
            )}

            {selectedComplaint.status === 'resolved' && (
              <div className="alert alert-success mb-20">
                <strong>✅ Resolved On:</strong> {selectedComplaint.resolvedDate}
                <div style={{marginTop: '5px'}}>
                  <strong>Resolved By:</strong> {selectedComplaint.resolvedBy}
                </div>
              </div>
            )}

            <div className="flex gap-15">
              {selectedComplaint.status === 'pending' && (
                <>
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      handleStatusUpdate(selectedComplaint.id, 'in-progress');
                      setSelectedComplaint(null);
                    }}
                  >
                    🔄 Mark In Progress
                  </button>
                  <button 
                    className="btn btn-success"
                    onClick={() => {
                      handleStatusUpdate(selectedComplaint.id, 'resolved');
                      setSelectedComplaint(null);
                    }}
                  >
                    ✅ Mark Resolved
                  </button>
                  <select 
                    className="form-control form-select"
                    onChange={(e) => {
                      if (e.target.value) {
                        handleAssignTeam(selectedComplaint.id, e.target.value);
                        setSelectedComplaint(null);
                      }
                    }}
                    style={{maxWidth: '200px'}}
                  >
                    <option value="">👷 Assign Team...</option>
                    <option value="Maintenance Team Alpha">Maintenance Team Alpha</option>
                    <option value="Electrical Team B">Electrical Team B</option>
                    <option value="Water Dept Team C">Water Dept Team C</option>
                    <option value="Sanitation Team D">Sanitation Team D</option>
                  </select>
                </>
              )}
              
              {selectedComplaint.status === 'in-progress' && (
                <button 
                  className="btn btn-success"
                  onClick={() => {
                    handleStatusUpdate(selectedComplaint.id, 'resolved');
                    setSelectedComplaint(null);
                  }}
                >
                  ✅ Mark Resolved
                </button>
              )}
              
              <button className="btn btn-secondary">🗺️ View on Map</button>
              <button className="btn btn-warning">📋 Add Notes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthorityDashboard;
