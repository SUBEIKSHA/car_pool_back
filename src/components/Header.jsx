import React from 'react';

const Header = ({ title }) => {
  return (
    <header className="header dashboard-header">
      <h1>{title}</h1>
      <button className="profile-btn">
        <span className="icon">👤</span> Profile
      </button>
    </header>
  );
};

export default Header;
