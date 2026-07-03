import React from 'react';
import './Header.css';

export default function Header({ userName, userRole }) {
  return (
    <header className="main-header">
      <div className="search-container">
        <input type="text" placeholder="Search tasks, projects, or team members..." className="search-input" />
      </div>
      <div className="user-profile">
        <div className="user-info">
          <span className="user-name">{userName}</span>
          <span className="user-role">{userRole}</span>
        </div>
        <div className="user-avatar"></div>
      </div>
    </header>
  );
}