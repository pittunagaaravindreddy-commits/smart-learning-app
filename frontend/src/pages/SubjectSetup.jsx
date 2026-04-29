import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
const SUGGESTIONS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'Computer Science', 'Economics', 'Psychology'];

const SubjectSetup = ({ assessment, onComplete }) => {
  const [subjects, setSubjects] = useState([]);
  const [input, setInput] = useState('');
  const [examDate, setExamDate] = useState('');

  const addSubject = (name) => {
    const subName = name || input;
    if (!subName) return;
    const newSub = {
      id: Date.now(),
      name: subName,
      priority: 'Medium',
      difficulty: 'Medium',
      color: COLORS[subjects.length % COLORS.length],
      days: [true, true, true, true, true, false, false],
      allocatedTime: 0,
      progress: 0
    };
    setSubjects([...subjects, newSub]);
    setInput('');
  };

  const removeSubject = (id) => setSubjects(subjects.filter(s => s.id !== id));

  const updateSub = (id, k, v) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [k]: v } : s));
  };

  const toggleDay = (id, di) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, days: s.days.map((d, i) => i === di ? !d : d) } : s));
  };

  const finalize = () => {
    confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 } });
    onComplete(subjects);
  };

  return (
    <section className="page active">
      <div className="assessment-container" style={{ maxWidth: '1000px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h1>Set Up Your Subjects 📚</h1>
          <p className="text-muted">We'll auto-distribute time based on priority and difficulty.</p>
        </div>

        <div className="glass-card" style={{ marginBottom: '2rem', border: '1px dashed var(--accent-purple)' }}>
          <h3 style={{ marginBottom: '1rem' }}>Add Subject</h3>
          <div style={{ display: 'flex', gap: '1rem', margin: '1.5rem 0' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Quantum Physics..." 
              style={{ flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: 'white', outline: 'none' }} 
            />
            <button className="btn-primary" style={{ width: 'auto', padding: '0 2.5rem' }} onClick={() => addSubject()}>Add</button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {SUGGESTIONS.map(s => (
              <div key={s} className="chip" onClick={() => addSubject(s)}>{s}</div>
            ))}
          </div>
        </div>

        <div className="subject-grid">
          {subjects.map(s => (
            <div key={s.id} className="subject-card glass-card" style={{ borderLeft: `10px solid ${s.color}` }}>
              <i className="fas fa-times delete-btn" onClick={() => removeSubject(s.id)}></i>
              <h3 style={{ marginBottom: '1rem' }}>{s.name}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-muted" style={{ fontSize: '0.7rem' }}>Priority</label>
                <select 
                  style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', padding: '0.4rem', borderRadius: '8px' }}
                  value={s.priority}
                  onChange={(e) => updateSub(s.id, 'priority', e.target.value)}
                >
                  <option>High</option><option>Medium</option><option>Low</option>
                </select>
                <label className="text-muted" style={{ fontSize: '0.7rem' }}>Difficulty</label>
                <select 
                  style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', padding: '0.4rem', borderRadius: '8px' }}
                  value={s.difficulty}
                  onChange={(e) => updateSub(s.id, 'difficulty', e.target.value)}
                >
                  <option>Hard</option><option>Medium</option><option>Easy</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        {subjects.length > 0 && (
          <div className="glass-card" style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Weekly Mastery Plan</h3>
            <div className="calendar-grid">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                <div key={d} className="day-column">
                  <strong style={{ display: 'block', marginBottom: '1rem' }}>{d}</strong>
                  {subjects.map(s => (
                    <div 
                      key={s.id} 
                      className={`day-block ${s.days[i] ? 'active' : ''}`} 
                      style={{ background: s.color }} 
                      onClick={() => toggleDay(s.id, i)}
                    >
                      {s.name.slice(0, 3)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '1.2rem 4rem' }} 
            onClick={finalize}
            disabled={subjects.length < 2}
          >
            Build My Schedule 🚀
          </button>
        </div>
      </div>
    </section>
  );
};

export default SubjectSetup;
