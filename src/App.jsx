import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';

import Dashboard from './components/Dashboard';
import RecentActivity from './components/recentactivity';
import ActiveAlerts from './components/active-alerts';
import './App.css';
import Homepage from './components/homepage';
import Municipalhome from './components/Municipalhome';
import Citizenpage from './components/CitizenPage' ;
import SmartWasteManagement from './components/SmartWasteManagement';

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    function handleMouseMove(e) {
      if (e.clientX <= 60) {
        setSidebarOpen(true);
      } else if (e.clientX > 250) {
        setSidebarOpen(false);
      }
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <Router>
      <div className="app-container">
        <Sidebar isOpen={sidebarOpen} />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Homepage/>} />
            <Route path="/municipal" element={<Municipalhome />} />
            <Route path="/Citizenpage" element={<Citizenpage/>}/>
            <Route path="/SmartWasteManagement" element={<SmartWasteManagement/>}/>
            <Route path="/recent-activity" element={<RecentActivity />} />
            <Route path="/active-alerts" element={<ActiveAlerts />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;