import React, { useState, useEffect } from 'react';

import Login from './components/Login';
import ComplaintDashboard from './components/ComplaintDashboard';


function App() {
  const [user, setUser] = useState(null);

  // Check for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('complaint_portal_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('complaint_portal_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('complaint_portal_user');
  };

  return (
    <div className="font-sans antialiased text-slate-800 bg-slate-50 min-h-screen">
      {user ? (
        <ComplaintDashboard user={user} onLogout={handleLogout} />
      ) : (
        <Login onSuccess={handleLoginSuccess} />
      )}
    </div>
  );
}

export default App;
