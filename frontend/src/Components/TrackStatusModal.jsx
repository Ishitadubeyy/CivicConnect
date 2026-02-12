import React, { useMemo, useState } from 'react';
import { FiSearch, FiCheckCircle, FiAlertTriangle, FiClock, FiBarChart } from 'react-icons/fi';
import './styles.css';

const statusClass = (s) => ({
	pending: 'status-pending',
	'in-progress': 'status-in-progress',
	resolved: 'status-resolved',
	escalated: 'status-escalated',
}[s] || 'status-pending');

const statusIcon = (s) => ({
	pending: <FiClock />, 
	'in-progress': <FiBarChart />, 
	resolved: <FiCheckCircle />, 
	escalated: <FiAlertTriangle />,
}[s] || <FiClock />);

export default function TrackStatusModal({ isOpen, onClose }) {
	const [inputId, setInputId] = useState('');

	const complaints = useMemo(() => ([
		{ id: 'CC2024001', title: 'Pothole on Main Street', status: 'in-progress', lastUpdated: '2024-01-20' },
		{ id: 'CC2024002', title: 'Water supply disruption', status: 'escalated', lastUpdated: '2024-01-22' },
		{ id: 'CC2024003', title: 'Streetlight not working', status: 'resolved', lastUpdated: '2024-01-14' },
	]), []);

	const match = useMemo(() => complaints.find(c => c.id.toLowerCase() === inputId.trim().toLowerCase()), [complaints, inputId]);

	if (!isOpen) return null;
	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal fade-in" onClick={(e) => e.stopPropagation()}>
				<h2 style={{marginTop:0}}>Track Complaint</h2>
				<div className="form-group" style={{marginTop: '12px'}}>
					<label className="form-label">Enter Issue ID</label>
					<div className="flex gap-10" style={{alignItems:'center'}}>
						<input className="form-control" placeholder="e.g. CC2024001" value={inputId} onChange={(e)=>setInputId(e.target.value)} />
						<button className="btn btn-primary" onClick={()=>setInputId(inputId.trim())}><FiSearch /> Search</button>
					</div>
				</div>

				{inputId && (
					<div className="card" style={{marginTop: '10px'}}>
						{match ? (
							<div className="flex flex-between align-center">
								<div>
									<div style={{fontWeight:700}}>{match.title}</div>
									<div style={{color:'#6b7280'}}>ID: {match.id} • Last update: {match.lastUpdated}</div>
								</div>
								<div className={`status-badge ${statusClass(match.status)}`} style={{display:'flex', alignItems:'center', gap:6}}>
									{statusIcon(match.status)} {match.status.toUpperCase()}
								</div>
							</div>
						) : (
							<div style={{color:'#6b7280'}}>No complaint found with ID “{inputId}”.</div>
						)}
					</div>
				)}

				<div className="flex gap-10" style={{marginTop: '16px', justifyContent:'flex-end'}}>
					<button className="btn btn-secondary" onClick={onClose}>Close</button>
					<a className="btn btn-primary" href="/citizen/track">Open Full Tracker</a>
				</div>
			</div>
		</div>
	);
}
