import React, { useState, useEffect } from 'react';
import { fetchQuotes } from '../services/api';
import confetti from 'canvas-confetti';

const Dashboard = ({ subjects, streak, assessment }) => {
  const [quote, setQuote] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchQuotes().then(data => {
      setQuote(data[Math.floor(Math.random() * data.length)].text);
    });
    
    const dayIndex = (new Date().getDay() + 6) % 7;
    setTasks(subjects.filter(s => s.days[dayIndex]).map(s => ({ ...s, completed: false })));
  }, [subjects]);

  const toggleTask = (id) => {
    const newTasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(newTasks);
    
    const allDone = newTasks.every(t => t.completed);
    if (allDone && newTasks.length > 0) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const effort = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section className="page app-shell active">
      <div className="motivation-banner">
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Start your journey today! 💪</h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginTop: '0.5rem' }}>"{quote}"</p>
        </div>
        <div className="streak-badge">
          <i className="fas fa-fire" style={{ color: '#ff8c00', fontSize: '1.5rem' }}></i>
          <span style={{ fontSize: '1.5rem' }}>{streak}</span>
        </div>
      </div>

      <div className="stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', width: '100%', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
          <i className="fas fa-bolt" style={{ color: 'var(--accent-blue)', fontSize: '1.5rem', marginBottom: '0.5rem' }}></i>
          <p className="text-muted">Streak</p><h2>{streak} Days</h2>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
          <i className="fas fa-check-circle" style={{ color: 'var(--success)', fontSize: '1.5rem', marginBottom: '0.5rem' }}></i>
          <p className="text-muted">Progress</p><h2>{completedCount} / {totalCount}</h2>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
          <i className="fas fa-clock" style={{ color: 'var(--warning)', fontSize: '1.5rem', marginBottom: '0.5rem' }}></i>
          <p className="text-muted">Study Time</p><h2>{(completedCount * 1.5).toFixed(1)}</h2>
        </div>
        <div className="glass-card" style={{ textAlign: 'center', padding: '1.5rem' }}>
          <i className="fas fa-chart-line" style={{ color: 'var(--accent-purple)', fontSize: '1.5rem', marginBottom: '0.5rem' }}></i>
          <p className="text-muted">Effort</p><h2>{effort}%</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', width: '100%' }}>
        <div>
          <div style={{ display: 'flex', justifySelf: 'space-between', alignItems: 'center', marginBottom: '1.5rem', width: '100%', justifyContent: 'space-between' }}>
            <h3>Today's Mastery Tasks</h3>
            <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '0.4rem 1rem', borderRadius: '50px', fontWeight: 700, fontSize: '0.8rem' }}>
              {completedCount === totalCount && totalCount > 0 ? 'ALL DONE ✓' : 'IN PROGRESS'}
            </span>
          </div>
          <div className="task-list">
            {tasks.length === 0 ? (
              <div className="glass-card" style={{ textAlign: 'center', width: '100%' }}>
                <h3>Recharge Day 🔋</h3>
                <p className="text-muted">No scheduled tasks for today. Relax!</p>
              </div>
            ) : (
              tasks.map(task => (
                <div key={task.id} className="task-card">
                  <div style={{ width: '10px', height: '60%', background: task.color, borderRadius: '5px', position: 'absolute', left: 0 }}></div>
                  <div style={{ flex: 1 }}>
                    <h4>{task.name}</h4>
                    <p className="text-muted">Mastery Session</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    style={{ width: '25px', height: '25px', cursor: 'pointer' }} 
                  />
                </div>
              ))
            )}
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: '1.5rem' }}>Unlocked Achievements</h3>
          <div className="glass-card" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', padding: '1.5rem' }}>
            {/* Achievement badges would go here */}
            <div className="streak-badge" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid #ffd700' }}>
              <i className="fas fa-medal" style={{ color: '#ffd700' }}></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
