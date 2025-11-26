import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1>Loan Issuance & Team Management System</h1>
      </header>
      <main className="landing-main">
        <div className="button-container">
          <Link to="/student-login" className="login-button">Login as Student</Link>
          <Link to="/admin-login" className="login-button">Login as Admin</Link>
        </div>
      </main>
    </div>
  );
};

export default Landing;
