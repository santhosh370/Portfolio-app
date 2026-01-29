import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (section) => {
    setActiveLink(section);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <a href="#home" className="logo">Santhosh Kumar R<span>.</span></a>
        
        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <a 
            href="#home" 
            className={activeLink === 'home' ? 'active' : ''}
            onClick={() => handleNavClick('home')}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={activeLink === 'about' ? 'active' : ''}
            onClick={() => handleNavClick('about')}
          >
            About
          </a>
          <a 
            href="#services" 
            className={activeLink === 'services' ? 'active' : ''}
            onClick={() => handleNavClick('services')}
          >
            Services
          </a>
          <a 
            href="#portfolio" 
            className={activeLink === 'portfolio' ? 'active' : ''}
            onClick={() => handleNavClick('portfolio')}
          >
            Portfolio
          </a>
          <a 
            href="#contact" 
            className={activeLink === 'contact' ? 'active' : ''}
            onClick={() => handleNavClick('contact')}
          >
            Contact
          </a>
        </div>
        
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <div className="hamburger"></div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;