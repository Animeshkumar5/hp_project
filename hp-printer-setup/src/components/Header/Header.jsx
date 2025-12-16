import React, { useState } from 'react';
import './Header.css';
import ContactModal from '../Contact/ContactModal';
// Using react-icons for a professional look (if you installed it), otherwise unicode
import { FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa'; 

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Function to toggle mobile menu
  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="header">
        <div className="container header-container">
          
          {/* 1. Logo */}
          <div className="logo">
            Print<span>Setup</span>
          </div>

          {/* 2. Mobile Menu Toggle Button */}
          <button className="mobile-toggle" onClick={toggleMenu}>
            {isMobileMenuOpen ? '✖' : '☰'} 
          </button>

          {/* 3. Navigation Menu (Links + Buttons) */}
          <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            
            <ul style={{ display: 'flex', gap: '30px', listStyle: 'none', padding: 0, margin: 0, flexDirection: isMobileMenuOpen ? 'column' : 'row', alignItems: 'center' }}>
              <li><a href="#" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
              <li><a href="#setup" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Setup Guide</a></li>
              <li><a href="#support" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Support</a></li>
            </ul>

            {/* Action Buttons (Phone + Contact) */}
            <div className="header-actions" style={{ display: isMobileMenuOpen ? 'flex' : 'flex', flexDirection: isMobileMenuOpen ? 'column' : 'row' }}>
              
              {/* Helpline Number */}
              <a href="tel:+18001234567" className="phone-link">
                 <span style={{color: 'var(--primary)'}}>📞</span> +1 (800) 123-4567
              </a>

              {/* Contact Button */}
              <button 
                className="btn-contact"
                onClick={() => {
                  setIsModalOpen(true);
                  setIsMobileMenuOpen(false); // Close menu if open
                }}
              >
                Contact Expert
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Modal Component */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Header;