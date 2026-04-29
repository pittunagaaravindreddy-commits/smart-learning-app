import React, { useState } from 'react';
import { loginUser } from '../services/api';

const Auth = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegister) {
      // Mock registration
      const userData = { name, email };
      localStorage.setItem('registeredUser', JSON.stringify({ ...userData, password }));
      onLogin(userData);
    } else {
      const result = await loginUser(email, password);
      if (result.success) {
        onLogin(result.user);
      } else {
        alert(result.message);
      }
    }
  };

  const handleDemoLogin = () => {
    setEmail('student@learn.com');
    setPassword('learn123');
    loginUser('student@learn.com', 'learn123').then(res => {
      if (res.success) onLogin(res.user);
    });
  };

  return (
    <section className="page active" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="bg-blobs">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
        </div>
      <div className="auth-container glass-card">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-muted">Elevate your learning experience</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="input-group">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder=" " required />
              <label>Full Name</label>
            </div>
          )}
          <div className="input-group">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder=" " required />
            <label>Email Address</label>
          </div>
          <div className="input-group">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" " required />
            <label>Password</label>
          </div>
          
          {!isRegister && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input type="checkbox" /> <span className="text-muted" style={{ fontSize: '0.9rem' }}>Remember Me</span>
              </label>
              <a href="#" className="text-muted" style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', textDecoration: 'none' }}>Forgot Password?</a>
            </div>
          )}
          
          <button type="submit" className="btn-primary">
            {isRegister ? 'Sign Up →' : 'Login →'}
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p className="text-muted">
            {isRegister ? 'Already have an account?' : 'New here?'} 
            <a 
              href="#" 
              onClick={() => setIsRegister(!isRegister)} 
              style={{ color: 'var(--accent-purple)', fontWeight: 600, textDecoration: 'none', marginLeft: '0.5rem' }}
            >
              {isRegister ? 'Sign In' : 'Create Account'}
            </a>
          </p>
        </div>
        
        {!isRegister && (
          <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
            <button 
              type="button" 
              className="btn-primary" 
              style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'none', border: '1px solid var(--glass-border)' }} 
              onClick={handleDemoLogin}
            >
              <i className="fas fa-user-shield"></i> Quick Demo Login
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Auth;
