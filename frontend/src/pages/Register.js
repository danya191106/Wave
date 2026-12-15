import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

function Register() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card text-center">
        <h2 className="wave-logo mb-2">🌊 Wave</h2>
        <p className="text-muted mb-4">{t.registerSub}</p>
        
        <div className="text-start">
          <h4 className="mb-1">{t.createAccount}</h4>
          <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>Pick a username and get started on Wave.</p>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium">{t.username}</label>
              <input type="text" name="username" className="form-control" placeholder="@alex_rivera" onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-medium">{t.email}</label>
              <input type="email" name="email" className="form-control" placeholder="alex@wave.social" onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="form-label fw-medium">{t.password}</label>
              <input type="password" name="password" className="form-control" placeholder="Create a password" onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary w-100">{t.createAccount}</button>
          </form>

          <p className="text-center mt-4 mb-0" style={{ fontSize: '0.9rem' }}>
            {t.hasAccount} <Link to="/login" className="text-decoration-none fw-semibold">{t.login}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;