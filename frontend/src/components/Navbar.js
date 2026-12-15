import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function Navbar() {
  const { t } = useLanguage();
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <nav className="navbar navbar-expand navbar-custom py-3 px-4">
      <Link className="navbar-brand wave-logo" to="/feed">🌊 Wave</Link>
      <div className="ms-auto d-flex align-items-center gap-3">
        {user && (
          <span className="text-muted" style={{ fontSize: '0.9rem' }}>
            Welcome, {user.username}
          </span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;