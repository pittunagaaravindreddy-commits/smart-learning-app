import React, { useState, useEffect } from 'react';
import { fetchQuestions } from '../services/api';
import confetti from 'canvas-confetti';

const LearningSession = ({ subjects }) => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);

  useEffect(() => {
    let interval;
    if (selectedSubject) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [selectedSubject]);

  const startSession = async (subject) => {
    const data = await fetchQuestions(subject.name);
    setQuestions(data.sort(() => Math.random() - 0.5).slice(0, 5));
    setSelectedSubject(subject);
    setCurrentQIndex(0);
    setTimer(0);
    setSelectedOption(null);
  };

  const handleNext = () => {
    if (selectedOption === questions[currentQIndex].correct) {
      confetti({ particleCount: 50, origin: { y: 0.8 } });
      setConsecutiveWrong(0);
    } else {
      setConsecutiveWrong(prev => prev + 1);
      if (consecutiveWrong + 1 >= 3) {
        alert("Fatigue alert: You've missed 3 in a row. Take a short break! ☕");
        setConsecutiveWrong(0);
      }
    }

    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOption(null);
    } else {
      alert("Session complete! Great effort!");
      setSelectedSubject(null);
    }
  };

  const formatTime = (s) => {
    const mins = Math.floor(s / 60).toString().padStart(2, '0');
    const secs = (s % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  if (!selectedSubject) {
    return (
      <section className="page app-shell active">
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {subjects.map(s => (
            <button 
              key={s.id} 
              className="btn-primary" 
              style={{ width: 'auto', background: s.color, borderRadius: '12px', fontSize: '0.9rem' }} 
              onClick={() => startSession(s)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h2>Select a subject to initialize adaptive session</h2>
        </div>
      </section>
    );
  }

  const q = questions[currentQIndex];

  return (
    <section className="page app-shell active">
      <div className="glass-card" style={{ padding: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div className="streak-badge" style={{ background: 'var(--accent-purple)', borderRadius: '12px' }}>
            Difficulty: {q.difficulty}
          </div>
          <div className="timer-display">{formatTime(timer)}</div>
        </div>
        
        <h2 style={{ marginBottom: '2.5rem', fontSize: '1.8rem', lineHeight: '1.4' }}>{q.question}</h2>
        
        <div style={{ display: 'grid', gap: '1.2rem', textAlign: 'left' }}>
          {q.options.map((opt, i) => (
            <button 
              key={i} 
              className="btn-primary" 
              style={{ background: selectedOption === i ? 'var(--accent-purple)' : 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)', textAlign: 'left' }} 
              onClick={() => setSelectedOption(i)}
            >
              {opt}
            </button>
          ))}
        </div>
        
        <div style={{ marginTop: '3.5rem', display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <button className="btn-primary" style={{ width: 'auto', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>Get a Hint</button>
          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '1rem 4rem' }} 
            disabled={selectedOption === null}
            onClick={handleNext}
          >
            {currentQIndex === questions.length - 1 ? 'Finish Session' : 'Submit Answer'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default LearningSession;
