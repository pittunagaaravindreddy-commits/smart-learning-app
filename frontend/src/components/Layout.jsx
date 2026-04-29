import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children, user, onLogout, activeTab, onTabSwitch, streak }) => {
  return (
    <div className="app-container">
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      {user && (
        <Navbar 
          activeTab={activeTab} 
          onTabSwitch={onTabSwitch} 
          onLogout={onLogout} 
          streak={streak} 
        />
      )}
      
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;
