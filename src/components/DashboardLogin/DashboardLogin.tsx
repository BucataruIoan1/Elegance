import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDashboardLogin } from '../../hooks/useDashboardLogin';
import './DashboardLogin.css';

const DashboardLogin: React.FC = () => {
  const { username, setUsername, password, setPassword, submitting, authError, canSubmit, onSubmit } = useDashboardLogin();

  return (
    <div className="dashboard-login-page">
      <div className="dashboard-login-container">
        <Link to="/" className="dashboard-login-brand">
          ELEGANCE
        </Link>
        <motion.div
          className="dashboard-login-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="dashboard-login-title">Admin</h1>
          <div className="dashboard-login-subtitle">Autentifică-te pentru a accesa dashboard-ul.</div>

          {authError && <div className="dashboard-login-error">{authError}</div>}

          <form className="dashboard-login-form" onSubmit={onSubmit}>
            <label className="dashboard-login-field">
              <span className="dashboard-login-label">Email</span>
              <input
                className="dashboard-login-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@elegance.ro"
                autoComplete="username"
              />
            </label>

            <label className="dashboard-login-field">
              <span className="dashboard-login-label">Parolă</span>
              <input
                className="dashboard-login-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </label>

            <button className="dashboard-login-submit" type="submit" disabled={!canSubmit}>
              {submitting ? 'Se verifică...' : 'Intră'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardLogin;
