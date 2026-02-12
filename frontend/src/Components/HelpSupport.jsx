import React from 'react';
import './styles.css';

const HelpSupport = () => {
  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>🆘 Help & Support</h1>
          <p>Find answers, chat with support, or contact us</p>
        </div>

        <div className="card-grid">
          <div className="card" style={{padding:'20px'}}>
            <h3>FAQs</h3>
            <p style={{color:'#666'}}>Common questions about reporting and tracking issues.</p>
            <ul style={{marginLeft:'18px'}}>
              <li>How do I report an issue?</li>
              <li>How long until my ticket is addressed?</li>
              <li>How to escalate?</li>
            </ul>
          </div>

          <div className="card" style={{padding:'20px'}}>
            <h3>Chatbot</h3>
            <p style={{color:'#666'}}>Ask a question and get instant answers.</p>
            <div className="file-upload">
              <div>🤖 Type your question here...</div>
            </div>
          </div>

          <div className="card" style={{padding:'20px'}}>
            <h3>Contact</h3>
            <p>📞 1800-123-456 • ✉️ support@cityconnect.gov.in</p>
            <button className="btn btn-secondary">Raise a portal-related issue</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;


