import React from 'react';

const Pathway = ({ subjects }) => {
  const nodes = ['Basics', 'Intermediate', 'Advanced', 'Mastery', 'Final Exam'];

  return (
    <section className="page app-shell active">
      <h1 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem', fontWeight: 800 }}>Visual Learning Roadmap</h1>
      <div className="pathway-map" style={{ position: 'relative', minHeight: '500px' }}>
        {nodes.map((node, i) => {
          const x = 100 + i * 220;
          const y = 200 + (i % 2 ? 50 : -50);
          
          return (
            <React.Fragment key={node}>
              <div 
                className={`node ${i < 2 ? 'mastered' : i === 2 ? '' : 'locked'}`} 
                style={{ left: `${x}px`, top: `${y}px` }}
              >
                <i className={`fas ${i < 2 ? 'fa-check' : i === 2 ? 'fa-play' : 'fa-lock'}`}></i>
                <span style={{ fontSize: '0.7rem', marginTop: '5px', fontWeight: 700 }}>{node}</span>
              </div>
              
              {i < nodes.length - 1 && (() => {
                const nx = 100 + (i + 1) * 220;
                const ny = 200 + ((i + 1) % 2 ? 50 : -50);
                const ang = Math.atan2(ny - y, nx - x) * 180 / Math.PI;
                const dist = Math.sqrt((nx - x) ** 2 + (ny - y) ** 2);
                
                return (
                  <div 
                    style={{ 
                      position: 'absolute', 
                      left: `${x + 45}px`, 
                      top: `${y + 45}px`, 
                      width: `${dist - 90}px`, 
                      height: '3px', 
                      background: i < 2 ? 'var(--success)' : 'rgba(255,255,255,0.1)', 
                      transform: `rotate(${ang}deg)`, 
                      transformOrigin: '0 0' 
                    }}
                  ></div>
                );
              })()}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
};

export default Pathway;
