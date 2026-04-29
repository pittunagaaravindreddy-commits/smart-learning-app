import React from 'react';

const Navbar = ({ activeTab, onTabSwitch, onLogout, streak }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'adaptive', label: 'Learning' },
    { id: 'pathway', label: 'Pathway' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'profile', label: 'Profile' }
  ];

  return (
    <nav>
      <div className="nav-brand">LearnFlow AI</div>
      <div className="nav-links">
        {tabs.map(tab => (
          <a 
            key={tab.id}
            className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabSwitch(tab.id)}
          >
            {tab.label}
          </a>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div className="streak-badge">
          <i className="fas fa-fire" style={{ color: '#ff4500' }}></i>
          <span>{streak}</span>
        </div>
        <button 
          className="btn-primary" 
          style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.9rem' }}
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
