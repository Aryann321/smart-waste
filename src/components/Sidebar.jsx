import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen }) => {
  return (
    <aside
      className="sidebar"
      style={{
        width: isOpen ? 250 : 60,
        transition: 'width 0.3s ease',
        overflow: 'hidden',
        backgroundColor: '#065f46',
        color: 'white',
        height: '100vh',
        padding: '1rem',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h2 style={{ 
        opacity: isOpen ? 1 : 0, 
        transition: 'opacity 0.3s ease',
        margin: 0,
        marginBottom: '20px',
        whiteSpace: 'nowrap'
      }}>
        EcoSmart
      </h2>
      
      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ marginBottom: '20px' }}>
            <NavLink 
              to="/" 
              end 
              className={({ isActive }) => 
                isActive ? 'active-link' : ''
              } 
              style={{ 
                color: 'white', 
                textDecoration: 'none',
                display: 'block',
                whiteSpace: 'nowrap'
              }}
            >
              {isOpen ? 'Dashboard' : '🏠'}
            </NavLink>
          </li>
          <li style={{ marginBottom: '20px' }}>
            <NavLink 
              to="/recent-activity" 
              className={({ isActive }) => 
                isActive ? 'active-link' : ''
              } 
              style={{ 
                color: 'white', 
                textDecoration: 'none',
                display: 'block',
                whiteSpace: 'nowrap'
              }}
            >
              {isOpen ? 'Recent Activity' : '📜'}
            </NavLink>
          </li>
          <li style={{ marginBottom: '20px' }}>
            <NavLink 
              to="/active-alerts" 
              className={({ isActive }) => 
                isActive ? 'active-link' : ''
              } 
              style={{ 
                color: 'white', 
                textDecoration: 'none',
                display: 'block',
                whiteSpace: 'nowrap'
              }}
            >
              {isOpen ? 'Active Alerts' : '⚠️'}
            </NavLink>
          </li>
        </ul>
      </nav>
      
      <p
        className="status-indicator"
        style={{
          opacity: isOpen ? 1 : 0,
          transition: 'opacity 0.3s ease',
          margin: 0,
          fontWeight: 'bold',
          color: '#34d399',
          whiteSpace: 'nowrap'
        }}
      >
        ● System Online
      </p>
    </aside>
  );
};

export default Sidebar;