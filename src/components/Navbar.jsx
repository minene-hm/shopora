import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <style>
        {`
          .navbar {
            background-color: #fff;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            position: fixed;
            top: 0;
            width: 100%;
            z-index: 1000;
            padding: 14px 0;
          }

          .navbar-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .navbar-logo {
            display: flex;
            align-items: center;
            text-decoration: none;
          }

          .navbar-logo img {
            height: 50px;
            margin-right: 10px;
          }

          .navbar-logo span {
            font-size: 24px;
            font-weight: bold;
            color: #CB0404;
          }

          .navbar-links {
            display: flex;
            justify-content: center;
            flex: 1;
          }

          .navbar-link {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            margin: 0 15px;
            padding: 5px 0;
            transition: color 0.3s ease;
          }

          .navbar-link:hover {
            color: #CB0404;
          }

          .navbar-icons {
            display: flex;
            align-items: center;
          }

          .navbar-cart {
            position: relative;
            margin-left: 20px;
            cursor: pointer;
            font-size: 1.2rem;
          }

          .navbar-cart-count {
            position: absolute;
            top: -8px;
            right: -12px;
            background-color: #CB0404;
            color: white;
            border-radius: 50%;
            width: 18px;
            height: 18px;
            font-size: 12px;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .navbar-account {
            position: relative;
            margin-left: 20px;
            cursor: pointer;
            font-size: 1.2rem;
            font-weight: 600;
            color: #333;
          }

          .navbar-menu {
            display: none;
            flex-direction: column;
            cursor: pointer;
            margin-left: 20px;
          }

          .navbar-menu span {
            width: 20px;
            height: 2px;
            background: #333;
            margin: 3px 0;
            transition: 0.3s;
          }

          .navbar-mobile-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            flex-direction: column;
            padding: 20px;
          }

          .navbar-mobile-menu.open {
            display: flex;
          }

          .navbar-mobile-link {
            text-decoration: none;
            color: #2c3e50;
            font-weight: 500;
            padding: 12px 0;
            border-bottom: 1px solid #eee;
            text-align: center;
            transition: color 0.3s ease;
          }

          .navbar-mobile-link:hover {
            color: #CB0404;
          }

          @media (max-width: 768px) {
            .navbar-links {
              display: none;
            }
            
            .navbar-menu {
              display: flex;
            }
            
            .navbar-logo span {
              font-size: 20px;
            }
            
            .navbar-logo img {
              height: 40px;
            }
          }

          @media (max-width: 480px) {
            .navbar-logo span {
              font-size: 18px;
            }
            
            .navbar-logo img {
              height: 35px;
            }
            
            .navbar-cart,
            .navbar-account {
              margin-left: 15px;
              font-size: 1rem;
            }
            
            .navbar-menu {
              margin-left: 15px;
            }
          }
        `}
      </style>

      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <img src={logo} alt="Shopora Logo" />
            <span>Shopora</span>
          </Link>

          <div className="navbar-links">
            <Link to="/" className="navbar-link">Home</Link>
            <Link to="/tech" className="navbar-link">Tech</Link>
            <Link to="/men" className="navbar-link">Men</Link>
            <Link to="/women" className="navbar-link">Women</Link>
            <Link to="/kids" className="navbar-link">Kids</Link>
          </div>

          <div className="navbar-icons">
            <div className="navbar-cart">
              <span>🛒</span>
              <span className="navbar-cart-count">3</span>
            </div>
            
            <div className="navbar-account">
              <span>Account</span>
            </div>

            <div 
              className="navbar-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <div className={`navbar-mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="navbar-mobile-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/tech" className="navbar-mobile-link" onClick={() => setIsMenuOpen(false)}>Tech</Link>
          <Link to="/men" className="navbar-mobile-link" onClick={() => setIsMenuOpen(false)}>Men</Link>
          <Link to="/women" className="navbar-mobile-link" onClick={() => setIsMenuOpen(false)}>Women</Link>
          <Link to="/kids" className="navbar-mobile-link" onClick={() => setIsMenuOpen(false)}>Kids</Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;