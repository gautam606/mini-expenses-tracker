import React from 'react';
import './Navbar.css';
import logoImage from './OIP (8).jpg'; // image is in the same folder as Navbar.js

const Navbar = ({ onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src={logoImage} alt="Logo" className="navbar-logo" />
        </div>
        <div className="navbar-menu">
          <button onClick={onLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
