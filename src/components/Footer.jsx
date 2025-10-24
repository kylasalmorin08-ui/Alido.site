import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🚗 EliteAuto</h3>
          <p>Driving innovation and excellence in automotive technology since 2010.</p>
          <div className="social-links">
            <a href="#">📘</a>
            <a href="#">🐦</a>
            <a href="#">📷</a>
            <a href="#">💼</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#models">Car Models</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Car Sales</a></li>
            <li><a href="#">Financing</a></li>
            <li><a href="#">Maintenance</a></li>
            <li><a href="#">Customization</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📞 +1 (555) 123-4567</p>
          <p>✉️ info@eliteauto.com</p>
          <p>📍 123 Automotive Ave, Detroit, MI</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 EliteAuto. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;