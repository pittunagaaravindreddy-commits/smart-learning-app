import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import SubjectSetup from './pages/SubjectSetup';
import LearningSession from './pages/LearningSession';
import Pathway from './pages/Pathway';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Chatbot from './components/Chatbot';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
  const [assessment, setAssessment] = useState(JSON.parse(localStorage.getItem('assessment')) || { level: '', habits: [], hours: 4 });
  const [subjects, setSubjects] = useState(JSON.parse(localStorage.getItem('subjects')) || []);
  const [streak, setStreak] = useState(JSON.parse(localStorage.getItem('streak')) || 0);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [view, setView] = useState('loading');

  useEffect(() => {
    checkProgress();
  }, [user, assessment, subjects]);

  const checkProgress = () => {
    if (!user) setView('auth');
    else if (!assessment.level) setView('onboarding');
    else if (subjects.length === 0) setView('subjects');
    else setView('app');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setView('auth');
  };

  const handleOnboardingComplete = (data) => {
    setAssessment(data);
    localStorage.setItem('assessment', JSON.stringify(data));
  };

  const handleSubjectsComplete = (data) => {
    setSubjects(data);
    localStorage.setItem('subjects', JSON.stringify(data));
  };

  if (view === 'auth') return <Auth onLogin={handleLogin} />;
  
  return (
    <Layout 
      user={user} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      onTabSwitch={setActiveTab}
      streak={streak}
    >
      {view === 'onboarding' && <Onboarding onComplete={handleOnboardingComplete} />}
      {view === 'subjects' && <SubjectSetup assessment={assessment} onComplete={handleSubjectsComplete} />}
      {view === 'app' && (
        <>
          {activeTab === 'dashboard' && <Dashboard subjects={subjects} streak={streak} assessment={assessment} />}
          {activeTab === 'adaptive' && <LearningSession subjects={subjects} />}
          {activeTab === 'pathway' && <Pathway subjects={subjects} />}
          {activeTab === 'analytics' && <Analytics subjects={subjects} />}
          {activeTab === 'profile' && <Profile user={user} assessment={assessment} subjects={subjects} streak={streak} />}
        </>
      )}
      <Chatbot subjects={subjects} />
    </Layout>
  );
}

export default App;
