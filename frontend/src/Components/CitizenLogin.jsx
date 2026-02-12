import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from './UserContext';
import './styles.css';

const CitizenLogin = () => {
  const { login } = useUser();
  const navigate = useNavigate();
  const [selectedAuth, setSelectedAuth] = useState('mobile');
  const [formData, setFormData] = useState({
    mobile: '',
    otp: '',
    aadhaar: '',
    digilocker: ''
  });
  const [showOTPField, setShowOTPField] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAuthSelection = (method) => {
    setSelectedAuth(method);
    setShowOTPField(false);
    setFormData({ mobile: '', otp: '', aadhaar: '', digilocker: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'mobile') {
      // Only allow numbers for mobile and limit to 10 characters
      const filteredValue = value.replace(/[^0-9]/g, '').slice(0, 10);
      setFormData({ ...formData, [name]: filteredValue });
    } else if (name === 'aadhaar') {
      // Only allow numbers for Aadhaar and limit to 12 characters
      const filteredValue = value.replace(/[^0-9]/g, '').slice(0, 12);
      setFormData({ ...formData, [name]: filteredValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSendOTP = () => {
    if (formData.mobile.length === 10) {
      setIsLoading(true);
      setTimeout(() => {
        setShowOTPField(true);
        setIsLoading(false);
      }, 2000);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      // Simulate user login - in real app, this would come from API
      const userData = {
        id: 'CIT_' + Date.now(),
        role: 'citizen',
        name: 'Citizen User',
        mobile: formData.mobile,
        loginTime: new Date().toISOString()
      };
      
      login(userData);
      alert('Login successful! Redirecting to citizen dashboard...');
      navigate('/citizen/dashboard');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="container">
      <div className="card fade-in">
        <div className="header">
          <h1>🏛️ CivicConnect</h1>
          <p>Secure & Transparent Civic Engagement Platform</p>
        </div>

        <div className="auth-options">
          <div 
            className={`auth-option ${selectedAuth === 'mobile' ? 'selected' : ''}`}
            onClick={() => handleAuthSelection('mobile')}
          >
            <h3>📱 Mobile OTP</h3>
            <p>Quick & secure login with your mobile number</p>
          </div>

          <div 
            className={`auth-option ${selectedAuth === 'aadhaar' ? 'selected' : ''}`}
            onClick={() => handleAuthSelection('aadhaar')}
          >
            <h3>🆔 Aadhaar (Optional)</h3>
            <p>Enhanced verification for priority handling</p>
          </div>

          <div 
            className={`auth-option ${selectedAuth === 'digilocker' ? 'selected' : ''}`}
            onClick={() => handleAuthSelection('digilocker')}
          >
            <h3>🔐 DigiLocker</h3>
            <p>Access via your DigiLocker account</p>
          </div>

          <div 
            className={`auth-option ${selectedAuth === 'janDhan' ? 'selected' : ''}`}
            onClick={() => handleAuthSelection('janDhan')}
          >
            <h3>🏦 Jan Dhan Account</h3>
            <p>Login using Jan Dhan linked mobile number</p>
          </div>
        </div>

        {selectedAuth && (
          <form onSubmit={handleLogin} className="slide-in">
            {selectedAuth === 'mobile' && (
              <>
                <div className="form-group">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    className="form-control"
                    placeholder="Enter 10-digit mobile number (numbers only)"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    maxLength="10"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
                
                {!showOTPField ? (
                  <button 
                    type="button" 
                    className="btn btn-primary w-full"
                    onClick={handleSendOTP}
                    disabled={formData.mobile.length !== 10 || isLoading}
                  >
                    {isLoading ? '📤 Sending...' : '📤 Send OTP'}
                  </button>
                ) : (
                  <div className="form-group">
                    <label className="form-label">Enter OTP</label>
                    <input
                      type="text"
                      name="otp"
                      className="form-control"
                      placeholder="Enter 6-digit OTP"
                      value={formData.otp}
                      onChange={handleInputChange}
                      maxLength="6"
                      pattern="[0-9]{6}"
                      required
                    />
                    <button 
                      type="submit" 
                      className="btn btn-success w-full mt-20"
                      disabled={formData.otp.length !== 6 || isLoading}
                    >
                      {isLoading ? '🔐 Verifying...' : '🔐 Verify & Login'}
                    </button>
                  </div>
                )}
              </>
            )}

            {selectedAuth === 'aadhaar' && (
              <>
                <div className="alert alert-info">
                  <strong>Privacy Note:</strong> Aadhaar number is stored as encrypted hash only. Full number never saved.
                </div>
                <div className="form-group">
                  <label className="form-label">Aadhaar Number (Optional)</label>
                  <input
                    type="password"
                    name="aadhaar"
                    className="form-control"
                    placeholder="Enter 12-digit Aadhaar number (numbers only)"
                    value={formData.aadhaar}
                    onChange={handleInputChange}
                    maxLength="12"
                    pattern="[0-9]{12}"
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary w-full"
                  disabled={isLoading}
                >
                  {isLoading ? '🔐 Authenticating...' : '🔐 Authenticate with Aadhaar'}
                </button>
              </>
            )}

            {selectedAuth === 'digilocker' && (
              <>
                <div className="form-group">
                  <label className="form-label">DigiLocker Username/Mobile</label>
                  <input
                    type="text"
                    name="digilocker"
                    className="form-control"
                    placeholder="Enter DigiLocker credentials"
                    value={formData.digilocker}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary w-full"
                  disabled={isLoading}
                >
                  {isLoading ? '🔗 Connecting...' : '🔗 Connect DigiLocker'}
                </button>
              </>
            )}

            {selectedAuth === 'janDhan' && (
              <>
                <div className="form-group">
                  <label className="form-label">Jan Dhan Linked Mobile</label>
                  <input
                    type="tel"
                    name="mobile"
                    className="form-control"
                    placeholder="Enter Jan Dhan linked mobile number (numbers only)"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    maxLength="10"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary w-full"
                  disabled={isLoading}
                >
                  {isLoading ? '🏦 Verifying...' : '🏦 Verify Jan Dhan Account'}
                </button>
              </>
            )}
          </form>
        )}

        <div className="privacy-badge text-center">
          🛡️ Your data is encrypted and secure
        </div>

        <div className="text-center mt-20">
          <p style={{color: '#666', fontSize: '0.9rem', marginBottom: '15px'}}>
            Don't have an account?
          </p>
          <Link to="/register" className="btn btn-secondary">
            Create New Account
          </Link>
        </div>

        <div className="text-center mt-20">
          <p style={{color: '#666', fontSize: '0.9rem'}}>
            Need help? Contact support at <strong>support@citizenconnect.gov.in</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CitizenLogin;
