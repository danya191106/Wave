import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaCompass, FaUser, FaCog } from 'react-icons/fa';

function BottomNav() {
  const location = useLocation();

  const navItems = [
    { path: '/feed', icon: <FaHome size={22} />, label: 'Home' },
    { path: '/explore', icon: <FaCompass size={22} />, label: 'Explore' },
    { path: '/profile', icon: <FaUser size={22} />, label: 'Profile' },
    { path: '/settings', icon: <FaCog size={22} />, label: 'Settings' },
  ];

  return (
    <div className="bottom-nav d-flex justify-content-around align-items-center py-2" style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'var(--card-bg)',
      borderTop: '1px solid var(--border-color)',
      zIndex: 1000,
      boxShadow: '0 -2px 10px rgba(0,0,0,0.05)'
    }}>
      {navItems.map((item) => (
        <Link 
          key={item.path} 
          to={item.path} 
          className="d-flex flex-column align-items-center text-decoration-none"
          style={{ 
            color: location.pathname === item.path ? 'var(--primary-color)' : 'var(--text-color)',
            opacity: location.pathname === item.path ? 1 : 0.6,
            fontSize: '0.75rem'
          }}
        >
          {item.icon}
          <span>{item.label}</span>
        </Link>
      ))}
    </div>
  );
}

export default BottomNav;