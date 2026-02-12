import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from './UserContext';

export default function Register() {
  const { login } = useUser();
  const navigate = useNavigate();
  const [role, setRole] = useState('citizen');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const api = process.env.REACT_APP_API_URL || 'http://localhost:5001';

  const handleNameChange = (e) => {
    const value = e.target.value;
    // Only allow letters, spaces, and common name characters (no numbers)
    const filteredValue = value.replace(/[^a-zA-Z\s\-'\.]/g, '');
    setFullName(filteredValue);
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Only allow numbers and limit to 10 characters
    const filteredValue = value.replace(/[^0-9]/g, '').slice(0, 10);
    setPhone(filteredValue);
  };

  const sendOtp = async () => {
    setError('');
    setSuccess('');
    if (!phone || phone.length < 10) { setError('Enter a valid phone number'); return; }
    // Bypass actual OTP sending for demo
    setOtpSent(true);
    setSuccess('OTP sent successfully (Demo mode)');
  };

  const verifyOtp = async () => {
    setError('');
    setSuccess('');
    if (!otp || otp.length < 4) { setError('Enter a valid OTP'); return; }
    // Bypass actual OTP verification for demo
    setOtpVerified(true);
    setSuccess('OTP verified (Demo mode)');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    // ✅ Validate name (letters + spaces only)
    if (!/^[A-Za-z\s]+$/.test(fullName)) {
      setError('Full name should only contain letters and spaces');
      return;
    }
    if (!otpVerified) { setError('Please verify OTP first'); return; }
    
    // Simulate user registration
    const userData = {
      id: role === 'citizen' ? 'CIT_' + Date.now() : 'AUTH_' + Date.now(),
      role: role,
      name: fullName,
      mobile: phone,
      loginTime: new Date().toISOString()
    };
    
    login(userData);
    setSuccess('Registered successfully! Redirecting to dashboard...');
    
    // Redirect to appropriate dashboard
    setTimeout(() => {
      const redirectPath = role === 'citizen' ? '/citizen/dashboard' : '/authority/dashboard';
      navigate(redirectPath);
    }, 2000);
  };

  return (
    <div className="container">
      <div className="card" style={{maxWidth:600, margin:'28px auto'}}>
        <h1>Create your account</h1>
        <p className="landing-muted" style={{marginTop:6}}>Select role, verify phone via OTP, and set password.</p>
        {error && <div className="alert alert-error" style={{marginTop:12}}>{error}</div>}
        {success && <div className="alert alert-success" style={{marginTop:12}}>{success}</div>}

        <form onSubmit={handleRegister} className="form" style={{marginTop:16}}>
          <label className="form-label">I am a</label>
          <div className="auth-options" style={{gridTemplateColumns:'repeat(2, 1fr)'}}>
            <div className={`auth-option ${role==='citizen'?'selected':''}`} onClick={()=>setRole('citizen')}>Citizen</div>
            <div className={`auth-option ${role==='authority'?'selected':''}`} onClick={()=>setRole('authority')}>Authority</div>
          </div>

          <label className="form-label">Full Name</label>
          <input className="form-control" value={fullName} onChange={handleNameChange} placeholder="Your name (letters only)" />

          <div className="grid" style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:10, marginTop:10}}>
            <div>
              <label className="form-label">Phone Number</label>
              <input className="form-control" value={phone} onChange={handlePhoneChange} placeholder="10-digit mobile (numbers only)" />
            </div>
            <div style={{alignSelf:'end'}}>
              <button type="button" onClick={sendOtp} className="btn btn-secondary" disabled={otpSent}>Send OTP</button>
            </div>
          </div>

          <div className="grid" style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:10, marginTop:10}}>
            <div>
              <label className="form-label">Enter OTP</label>
              <input className="form-control" value={otp} onChange={e=>setOtp(e.target.value.replace(/[^0-9]/g, ''))} placeholder="6-digit code" />
            </div>
            <div style={{alignSelf:'end'}}>
              <button type="button" onClick={verifyOtp} className="btn btn-primary" disabled={!otpSent || otpVerified}>Verify</button>
            </div>
          </div>

          <label className="form-label" style={{marginTop:10}}>Password</label>
          <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Create a password" />

          <button type="submit" className="btn btn-primary" style={{marginTop:16}}>Register</button>
        </form>
      </div>
    </div>
  );
}
