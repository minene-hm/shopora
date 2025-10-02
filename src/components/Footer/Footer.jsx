import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../../assets/logo.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <div className="footer-brand">
            <img src={logo} alt="SHOPORA Logo" className="footer-logo" />
            <span className="footer-brand-text">SHOPORA</span>
          </div>
          <p className="footer-description">
            Your premier destination for fashion, electronics, and lifestyle products. 
            We offer quality items at competitive prices with exceptional customer service.
          </p>
        </div>
        
        <div className="footer-column">
          <h4 className="footer-title">Company</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/kids">Kids</Link></li>
            <li><Link to="/tech">Tech</Link></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h4 className="footer-title">Get in Touch</h4>
          <div className="contact-info">
            <p className="contact-item">+1 (555) 123-4567</p>
            <p className="contact-item">contact@shopora.com</p>
          </div>
        </div>
      </div>

      <div className="copyright">
        <p>© Copyright 2025 SHOPORA. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;