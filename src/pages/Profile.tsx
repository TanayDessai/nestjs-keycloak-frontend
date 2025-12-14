import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
          <h1 className="profile-name">
            {user.firstName} {user.lastName}
          </h1>
          <p className="profile-username">@{user.username}</p>
        </div>

        <div className="profile-details">
          <h2>Profile Information</h2>
          
          <div className="detail-row">
            <span className="detail-label">First Name:</span>
            <span className="detail-value">{user.firstName}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Last Name:</span>
            <span className="detail-value">{user.lastName}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{user.email}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Username:</span>
            <span className="detail-value">{user.username}</span>
          </div>

          {user.roles && user.roles.length > 0 && (
            <div className="detail-row">
              <span className="detail-label">Roles:</span>
              <span className="detail-value">
                {user.roles.map((role, index) => (
                  <span key={index} className="role-badge">
                    {role}
                  </span>
                ))}
              </span>
            </div>
          )}

          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className="detail-value">
              <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                {user.isActive ? 'Active' : 'Inactive'}
              </span>
            </span>
          </div>

          {user.createdAt && (
            <div className="detail-row">
              <span className="detail-label">Member Since:</span>
              <span className="detail-value">
                {new Date(user.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          )}
        </div>

        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
