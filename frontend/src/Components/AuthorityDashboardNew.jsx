import React, { useState, useEffect } from 'react';
import { FiHelpCircle, FiAlertTriangle, FiPlay, FiCheckCircle, FiMapPin, FiUser, FiThumbsUp, FiPhone, FiMessageSquare, FiX, FiAward, FiBarChart2 } from 'react-icons/fi';
import './styles.css';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Custom MarkerLayer for complaint visualization
const MarkerLayer = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !points.length) return;

    const markers = points.map(([lat, lng, intensity]) => {
      const marker = L.circleMarker([lat, lng], {
        radius: Math.max(5, Math.min(20, intensity * 2)),
        fillColor: intensity > 20 ? '#dc2626' : intensity > 10 ? '#f59e0b' : '#10b981',
        color: '#ffffff',
        weight: 2,
        opacity: 0.8,
        fillOpacity: 0.6
      });
      
      marker.bindPopup(`Complaint intensity: ${intensity}`);
      return marker;
    });

    const group = L.layerGroup(markers).addTo(map);

    return () => {
      map.removeLayer(group);
    };
  }, [map, points]);

  return null;
};

const AuthorityDashboardNew = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('pending');
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    // Mock data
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

  const urgentComplaints = complaints.filter(c => (c.escalationDue !== null && c.escalationDue <= 1) && c.status !== 'resolved');
  const highPriorityCount = complaints.filter(c => c.priority === 'high' && c.status !== 'resolved').length;
  const pendingCount = complaints.filter(c => c.status === 'pending').length;
  const resolvedToday = complaints.filter(c => c.status === 'resolved').length;

  const heatmapPoints = complaints
    .filter(c => c.coordinates)
    .map(c => [c.coordinates.lat, c.coordinates.lng, c.upvotes || 1]);

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <div className="flex flex-between align-center">
            <div>
              <h1>Authority Dashboard</h1>
              <p>Manage and respond to citizen complaints</p>
            </div>
            <button className="btn btn-secondary" onClick={() => setShowHelp(!showHelp)}>
              <FiHelpCircle style={{marginRight: '6px'}} />Help
            </button>
          </div>
        </div>

        {/* Help Section */}
        {showHelp && (
          <div className="alert alert-info slide-in">
            <h4>Simple 3-Step Process:</h4>
            <ol style={{marginLeft: '20px', marginTop: '10px'}}>
              <li><strong>View:</strong> Click on any complaint to see full details</li>
              <li><strong>Action:</strong> Use "In Progress" or "Resolved" buttons</li>
              <li><strong>Notify:</strong> Citizens get automatic SMS updates</li>
            </ol>
          </div>
        )}

        {/* Urgent Alerts */}
        {urgentComplaints.length > 0 && (
          <div className="alert alert-warning">
            <h4><FiAlertTriangle style={{marginRight: '8px'}} />Urgent Attention Required!</h4>
            <p>{urgentComplaints.length} complaints nearing escalation deadline</p>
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
            <div className="stat-number" style={{color: '#28a745'}}>{resolvedToday}</div>
            <div className="stat-label">Resolved</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{complaints.length}</div>
            <div className="stat-label">Total Issues</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-15 mb-20">
          <select className="form-control form-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="all">All Status</option>
          </select>
          <select className="form-control form-select" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* Complaints List */}
        <div className="card" style={{padding: '0', background: '#f8f9fa'}}>
          <div style={{padding: '20px', borderBottom: '1px solid #e9ecef', background: 'white'}}>
            <h3>Complaints ({filteredComplaints.length})</h3>
          </div>
          {filteredComplaints.map((complaint) => (
            <div key={complaint.id} className="leaderboard-item" onClick={() => setSelectedComplaint(complaint)}>
              <div style={{minWidth: '50px', textAlign: 'center'}}>
                <div style={{fontSize: '1.2rem'}}>{getCategoryIcon(complaint.category)}</div>
                <div style={{fontSize: '0.7rem', color: getPriorityColor(complaint.priority)}}>
                  {complaint.priority.toUpperCase()}
                </div>
              </div>
              <div style={{flex: 1, paddingLeft: '15px'}}>
                <h4>{complaint.title}</h4>
                <div style={{color: '#6b7280', fontSize: '0.85rem'}}>
                  <FiMapPin style={{marginRight: '4px'}} />{complaint.location} | <FiUser style={{marginRight: '4px'}} />{complaint.citizenName}
                </div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: '8px', marginLeft: '15px'}}>
                {complaint.status === 'pending' && (
                  <>
                    <button className="btn btn-primary" style={{fontSize: '0.8rem', padding: '6px 12px'}} onClick={(e) => {e.stopPropagation(); handleStatusUpdate(complaint.id, 'in-progress')}}>
                      <FiPlay style={{marginRight: '4px'}} />Start Work
                    </button>
                    <button className="btn btn-success" style={{fontSize: '0.8rem', padding: '6px 12px'}} onClick={(e) => {e.stopPropagation(); handleStatusUpdate(complaint.id, 'resolved')}}>
                      <FiCheckCircle style={{marginRight: '4px'}} />Resolved
                    </button>
                  </>
                )}

                {complaint.status === 'in-progress' && (
                  <button className="btn btn-success" style={{fontSize: '0.8rem', padding: '6px 12px'}} onClick={(e) => {e.stopPropagation(); handleStatusUpdate(complaint.id, 'resolved')}}>
                    <FiCheckCircle style={{marginRight: '4px'}} />Mark Resolved
                  </button>
                )}

                {complaint.status === 'resolved' && (
                  <div className={`status-badge ${getStatusColor(complaint.status)}`} style={{fontSize: '0.7rem'}}>
                    <FiCheckCircle style={{marginRight: '4px'}} />RESOLVED
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredComplaints.length === 0 && (
            <div className="text-center" style={{padding: '40px', background: 'white'}}>
              <h3>No complaints to show</h3>
              <p style={{color: '#6b7280'}}>All caught up! Great work.</p>
            </div>
          )}
        </div>
      </div>

      {/* Complaint Modal */}
      {selectedComplaint && (
        <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px'}}>
              <h2 style={{margin: 0}}>{selectedComplaint.title}</h2>
              <button 
                onClick={() => setSelectedComplaint(null)} 
                style={{
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer', 
                  padding: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#374151',
                  transition: 'all 0.2s ease'
                }}
                title="Close"
                onMouseEnter={(e) => e.target.style.color = '#1e40af'}
                onMouseLeave={(e) => e.target.style.color = '#374151'}
              >
                Close <FiX />
              </button>
            </div>
            <p style={{marginBottom: '30px', fontSize: '1rem', lineHeight: '1.6'}}>{selectedComplaint.description}</p>
            <div style={{display: 'flex', gap: '15px'}}>
              <button className="btn btn-secondary"><FiPhone style={{marginRight: '6px'}} />Call</button>
              <button className="btn btn-secondary"><FiMessageSquare style={{marginRight: '6px'}} />SMS</button>
              <button className="btn btn-primary" onClick={() => { handleStatusUpdate(selectedComplaint.id, 'in-progress'); setSelectedComplaint(null); }}><FiPlay style={{marginRight: '6px'}} />Mark In Progress</button>
              <button className="btn btn-success" onClick={() => { handleStatusUpdate(selectedComplaint.id, 'resolved'); setSelectedComplaint(null); }}><FiCheckCircle style={{marginRight: '6px'}} />Mark Resolved</button>
            </div>
          </div>
        </div>
      )}

      {/* Complaint Map */}
      <div style={{ marginTop: "30px" }}>
        <h3>📍 Complaint Locations</h3>
        <MapContainer center={[28.6139, 77.2090]} zoom={13} scrollWheelZoom={true} style={{ height: "400px", width: "100%" }}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <MarkerLayer points={heatmapPoints} />
        </MapContainer>
      </div>
    </div>
  );
};

export default AuthorityDashboardNew;
