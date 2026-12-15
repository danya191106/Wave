import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

function Login() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5001/api/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/feed');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid Credentials');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card text-center">
        <h2 className="wave-logo mb-2">🌊 Wave</h2>
        <p className="text-muted mb-4">{t.loginSub}</p>
        
        <div className="text-start">
          <h4 className="mb-1">{t.welcomeBack}</h4>
          <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>{t.loginBtnSub}</p>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium">{t.email}</label>
              <input type="email" name="email" className="form-control" placeholder="alex@wave.social" onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="form-label fw-medium">{t.password}</label>
              <input type="password" name="password" className="form-control" placeholder="Enter your password" onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary w-100">{t.login}</button>
          </form>

          <p className="text-center mt-4 mb-0" style={{ fontSize: '0.9rem' }}>
            {t.noAccount} <Link to="/register" className="text-decoration-none fw-semibold">{t.register}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;