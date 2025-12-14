import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Welcome to User Management</h1>
        <p className="home-subtitle">
          A secure authentication system powered by NestJS and Keycloak
        </p>
        
        <div className="home-buttons">
          <Link to="/signup" className="home-button primary">
            Get Started
          </Link>
          <Link to="/login" className="home-button secondary">
            Login
          </Link>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Secure Authentication</h3>
            <p>Enterprise-grade security with Keycloak</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>User Management</h3>
            <p>Complete profile management system</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast & Reliable</h3>
            <p>Built with modern technologies</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
