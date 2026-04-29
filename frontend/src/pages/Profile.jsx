import React from 'react';

const Profile = ({ user, assessment, subjects, streak }) => {
  const initials = user.name.split(' ').map(n => n[0]).join('');

  const resetData = () => {
    if (window.confirm("This will PERMANENTLY delete all your learning progress. Proceed?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <section className="page app-shell active">
      <div className="glass-card" style={{ width: '100%', display: 'flex', gap: '4rem', alignItems: 'center', padding: '4rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ width: '160px', height: '160px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4.5rem', fontWeight: 900, boxShadow: '0 10px 40px rgba(139, 92, 246, 0.4)' }}>
          {initials}
        </div>
        <div style={{ zIndex: 1 }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>{user.name}</h1>
          <p className="streak-badge" style={{ marginTop: '0.8rem', width: 'fit-content', background: 'var(--accent-purple)' }}>
            LEVEL: {assessment.level.toUpperCase()}
          </p>
          <div style={{ display: 'flex', gap: '3rem', marginTop: '2rem' }}>
            <div><p className="text-muted">Study Days</p><h2 style={{ color: 'var(--accent-blue)' }}>{streak}</h2></div>
            <div><p className="text-muted">Mastery Hours</p><h2 style={{ color: 'var(--success)' }}>{(streak * assessment.hours * 0.85).toFixed(1)}</h2></div>
            <div><p className="text-muted">Peak Streak</p><h2 style={{ color: 'var(--warning)' }}>{streak}</h2></div>
          </div>
        </div>
      </div>

      <h2 style={{ marginTop: '4rem', marginBottom: '2rem' }}>Subject Proficiency</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', width: '100%' }}>
        {subjects.map(s => (
          <div key={s.id} className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
              <span>{s.name}</span>
              <strong>{Math.floor(Math.random() * 40) + 30}%</strong>
            </div>
            <div style={{ width: '100%', height: '10px', background: 'rgba(0,0,0,0.3)', borderRadius: '5px' }}>
              <div style={{ width: `${Math.floor(Math.random() * 40) + 30}%`, height: '100%', background: s.color, borderRadius: '5px' }}></div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '5rem' }}>
        <button className="btn-primary" style={{ width: 'auto', background: 'var(--danger)', padding: '1rem 4rem' }} onClick={resetData}>
          Factory Reset Profile
        </button>
      </div>
    </section>
  );
};

export default Profile;
