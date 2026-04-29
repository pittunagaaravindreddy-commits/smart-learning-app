import React, { useState, useRef, useEffect } from 'react';

const Chatbot = ({ subjects }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI learning assistant. How can I help you optimize your study path today?", side: 'bot' }
  ]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (text) => {
    const t = text.toLowerCase();
    
    if (t.includes('already know')) {
        const topic = text.replace(/i already know/i, '').trim();
        return `Great! I’ll skip ${topic || 'this topic'} and update your roadmap.`;
    }

    if (t.includes('what next')) {
        const nextSub = subjects.find(s => s.progress < 100);
        if (nextSub) return `You should move to ${nextSub.name}. It builds on what you’ve learned.`;
        return "You've mastered your current roadmap! Add more subjects to keep growing.";
    }

    if (t.includes('explain')) {
        const topic = text.replace(/explain/i, '').trim();
        if (topic.toLowerCase().includes('mitochondria')) return "Mitochondria are the powerhouses of the cell, generating energy (ATP) to keep the cell functioning.";
        return `Simply put, ${topic || 'this'} is a fundamental building block in your subject. Master the basics here before moving to advanced layers.`;
    }

    if (t.includes('hard') || t.includes('difficult')) {
        return `No problem. You can take a step back or break this into smaller steps.`;
    }

    if (t.includes('hello') || t.includes('hi')) return "Hello! Ready to guide you through your personalized learning roadmap.";
    
    return "I'm here to guide your learning. Ask me what to learn next, to explain a topic, or to skip what you already know.";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { text: input, side: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const botMsg = { text: getBotResponse(userMsg.text), side: 'bot' };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  return (
    <>
      <div id="chat-trigger" onClick={() => setIsOpen(!isOpen)}>
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-comment-dots'}`} style={{ fontSize: '1.5rem', color: 'white' }}></i>
      </div>

      {isOpen && (
        <div id="chat-window" className="glass-card" style={{ padding: 0 }}>
          <div className="chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ width: '10px', height: '10px', background: '#4ade80', borderRadius: '50%', boxShadow: '0 0 10px #4ade80' }}></div>
              <strong style={{ color: 'white' }}>LearnFlow AI Guide</strong>
            </div>
            <i className="fas fa-times" style={{ cursor: 'pointer', color: 'white' }} onClick={() => setIsOpen(false)}></i>
          </div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`message ${m.side}`}>
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-footer">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything..." 
              style={{ flex: 1, padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: 'white', outline: 'none' }} 
            />
            <button className="btn-primary" style={{ width: 'auto', padding: '0.8rem 1.2rem' }} onClick={handleSend}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
