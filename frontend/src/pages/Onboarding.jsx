import React, { useState } from 'react';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState('');
  const [habits, setHabits] = useState([]);
  const [hours, setHours] = useState(4);

  const toggleHabit = (h) => {
    if (habits.includes(h)) setHabits(habits.filter(x => x !== h));
    else setHabits([...habits, h]);
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else onComplete({ level, habits, hours });
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <section className="page active">
      <div className="assessment-container">
        <div className="step-progress">
          <div className="step-progress-bar" style={{ width: `${(step / 3) * 100}%` }}></div>
        </div>

        {step === 1 && (
          <div className="step">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2>Let's understand you better 🎯</h2>
              <p className="text-muted">Your baseline helps us adapt to your speed.</p>
            </div>
            <div className="level-cards">
              <div className={`level-card ${level === 'struggling' ? 'selected' : ''}`} onClick={() => setLevel('struggling')}>
                <i className="fas fa-seedling" style={{ color: '#4ade80', fontSize: '3.5rem', marginBottom: '1.5rem' }}></i>
                <h3>Struggling</h3>
                <p className="text-muted">I find it hard to keep up</p>
              </div>
              <div className={`level-card ${level === 'average' ? 'selected' : ''}`} onClick={() => setLevel('average')}>
                <i className="fas fa-bolt" style={{ color: '#fbbf24', fontSize: '3.5rem', marginBottom: '1.5rem' }}></i>
                <h3>Average</h3>
                <p className="text-muted">I manage but want to do better</p>
              </div>
              <div className={`level-card ${level === 'advanced' ? 'selected' : ''}`} onClick={() => setLevel('advanced')}>
                <i className="fas fa-rocket" style={{ color: '#a855f7', fontSize: '3.5rem', marginBottom: '1.5rem' }}></i>
                <h3>Advanced</h3>
                <p className="text-muted">I learn fast and want challenges</p>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2>Study Habits 🧠</h2>
              <p className="text-muted">Tell us your preferred learning styles.</p>
            </div>
            <div className="habit-chips">
              {['📖 Reading notes', '🎥 Watching videos', '✏️ Practice problems', '🗣️ Group study', '🔁 Flashcards', '📝 Mind mapping'].map(h => (
                <div 
                  key={h}
                  className={`chip ${habits.includes(h) ? 'selected' : ''}`} 
                  onClick={() => toggleHabit(h)}
                >
                  {h}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2>Daily Availability ⏰</h2>
              <p className="text-muted">How many hours can you commit per day?</p>
            </div>
            <div style={{ textAlign: 'center', padding: '0 2rem' }}>
              <input 
                type="range" 
                min="0.5" 
                max="8" 
                step="0.5" 
                value={hours} 
                onChange={(e) => setHours(parseFloat(e.target.value))} 
                style={{ width: '100%', margin: '2rem 0', height: '10px', borderRadius: '5px', outline: 'none' }} 
              />
              <h1 style={{ fontSize: '5rem', fontWeight: 900, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {hours.toFixed(1)}
              </h1>
              <p className="text-muted">Estimated study hours per day</p>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4rem', width: '100%' }}>
          <button 
            className="btn-primary" 
            style={{ width: 'auto', background: 'rgba(255,255,255,0.05)', opacity: step === 1 ? 0 : 1, border: '1px solid var(--glass-border)', pointerEvents: step === 1 ? 'none' : 'auto' }} 
            onClick={prevStep}
          >
            ← Back
          </button>
          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '1rem 3rem' }} 
            onClick={nextStep}
            disabled={step === 1 ? !level : step === 2 ? habits.length === 0 : false}
          >
            {step === 3 ? 'Complete Onboarding →' : 'Next Step →'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Onboarding;
