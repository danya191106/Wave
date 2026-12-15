import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import BottomNav from '../components/BottomNav';

function Settings() {
  const navigate = useNavigate();
  const { lang, changeLanguage, t } = useLanguage();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [showTerms, setShowTerms] = useState(false);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5" style={{ maxWidth: '600px' }}>
        <div className="settings-card">
          <h3 className="fw-bold mb-4">{t.settings}</h3>

          <div className="mb-4">
            <h6 className="fw-bold">{t.theme}</h6>
            <div className="d-flex gap-2">
              <button 
                className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => handleThemeChange('light')}
              >
                {t.light}
              </button>
              <button 
                className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => handleThemeChange('dark')}
              >
                {t.dark}
              </button>
            </div>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold">{t.language}</h6>
            <select className="form-select" value={lang} onChange={(e) => changeLanguage(e.target.value)}>
              <option value="en">English</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold">{t.terms}</h6>
            <button className="btn btn-outline-secondary" onClick={() => setShowTerms(!showTerms)}>
              {showTerms ? t.hideTerms : t.viewTerms}
            </button>
            {showTerms && (
              <div className="mt-3 p-3 rounded" style={{ background: 'var(--bg-color)', fontSize: '0.9rem' }}>
                <p>{t.t1}</p>
                <p>{t.t2}</p>
                <p>{t.t3}</p>
                <p className="mb-0">{t.t4}</p>
              </div>
            )}
          </div>

          <hr style={{ borderColor: 'var(--border-color)' }} />
          <button className="btn btn-danger w-100" onClick={handleLogout}>{t.logout}</button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export default Settings;