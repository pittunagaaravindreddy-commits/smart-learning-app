import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const Analytics = ({ subjects }) => {
  const weeklyRef = useRef(null);
  const masteryRef = useRef(null);

  useEffect(() => {
    const weeklyCtx = weeklyRef.current.getContext('2d');
    const weeklyChart = new Chart(weeklyCtx, {
      type: 'bar',
      data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets: [{
          label: 'Study Hours',
          data: [4.2, 3.8, 5.1, 4.5, 3.0, 1.5, 0.5],
          backgroundColor: 'rgba(139, 92, 246, 0.6)',
          borderRadius: 8
        }]
      },
      options: { plugins: { legend: { display: false } }, scales: { y: { ticks: { color: '#94a3b8' } }, x: { ticks: { color: '#94a3b8' } } } }
    });

    const masteryCtx = masteryRef.current.getContext('2d');
    const masteryChart = new Chart(masteryCtx, {
      type: 'doughnut',
      data: {
        labels: subjects.map(s => s.name),
        datasets: [{
          data: subjects.map(() => Math.floor(Math.random() * 40) + 30),
          backgroundColor: subjects.map(s => s.color),
          borderWidth: 0
        }]
      },
      options: { cutout: '70%', plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }
    });

    return () => {
      weeklyChart.destroy();
      masteryChart.destroy();
    };
  }, [subjects]);

  return (
    <section className="page app-shell active">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', width: '100%' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3>Weekly Performance (Hrs)</h3>
          <canvas ref={weeklyRef} style={{ marginTop: '1.5rem' }}></canvas>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3>Curriculum Mastery (%)</h3>
          <canvas ref={masteryRef} style={{ marginTop: '1.5rem' }}></canvas>
        </div>
        <div className="glass-card" style={{ gridColumn: 'span 2', padding: '2rem' }}>
          <h3>Consistency Heatmap (Last 100 Days)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 1fr)', gap: '6px', marginTop: '1.5rem' }}>
            {Array.from({ length: 100 }).map((_, i) => (
              <div 
                key={i} 
                style={{ 
                  width: '12px', 
                  height: '12px', 
                  background: Math.random() > 0.4 ? 'var(--success)' : 'rgba(255,255,255,0.05)', 
                  borderRadius: '2px', 
                  opacity: Math.random() * 0.8 + 0.2 
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
