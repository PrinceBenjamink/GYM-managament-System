import React from 'react';
import { FooterStyled } from '../styles/Footer.js';

const Footer = () => {
  return (
    <FooterStyled>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">GYM</h3>
            <p className="footer-description">
              Transform your fitness journey with our comprehensive gym management platform.
            </p>
            {/* <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">💼</a>
            </div> */}
          </div>
          
          <div className="footer-section">
            <h4 className="section-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="section-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#">Personal Training</a></li>
              <li><a href="#">Group Classes</a></li>
              <li><a href="#">Nutrition Plans</a></li>
              <li><a href="#">Fitness Tracking</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="section-title">Contact Info</h4>
            <div className="contact-info">
              <p>📍 123 Fitness Street, Gym City</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@gymapp.com</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2024 GYM Application. All rights reserved.</p>
          <p>Built with React, Express, and MongoDB</p>
        </div>
      </div>
    </FooterStyled>
  );
};

export default Footer;

