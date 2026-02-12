import React from 'react';
import './styles.css';

const ProfileSettings = () => {
  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>👤 Profile & Settings</h1>
          <p>Manage your information, language, and accessibility</p>
        </div>

        <div className="card-grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          <div>
            <h3>Personal Info</h3>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-control" placeholder="Your name"/>
            </div>
            <div className="form-group">
              <label className="form-label">Mobile</label>
              <input className="form-control" placeholder="10-digit mobile"/>
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-control" placeholder="name@example.com"/>
            </div>
            <button className="btn btn-primary">💾 Save</button>
          </div>

          <div>
            <h3>Preferences</h3>
            <div className="form-group">
              <label className="form-label">Language</label>
              <select className="form-control form-select">
                <option>English</option>
                <option>हिन्दी</option>
                <option>मराठी</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Accessibility</label>
              <select className="form-control form-select">
                <option>Default</option>
                <option>Large Text</option>
                <option>High Contrast</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Data & Privacy</label>
              <button className="btn btn-secondary">⬇️ Download My Data</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;


