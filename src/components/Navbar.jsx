import React, { useState } from 'react';
import PrimaryButton from './PrimaryButton.jsx';
import './Navbar.css';

const Navbar = ({ onExplore, onOrder }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>🚗 EliteAuto</h2>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#models" className="nav-link">Models</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        <div className="nav-buttons">
          <PrimaryButton 
            label="Explore Cars" 
            onClick={onExplore}
            type="outline"
          />
          <PrimaryButton 
            label="Order Now" 
            onClick={onOrder}
            type="primary"
          />
        </div>

        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;