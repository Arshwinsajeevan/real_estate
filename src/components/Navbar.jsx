import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', targetId: 'home', active: true },
    { name: 'Projects', targetId: 'projects', active: false },
    { name: 'Services', targetId: null, active: false },
    { name: 'Clientile', targetId: null, active: false },
    { name: 'Team', targetId: null, active: false },
    { name: 'Quality & Safety', targetId: null, active: false },
    { name: 'Awards', targetId: null, active: false },
    { name: 'About Us', targetId: 'about', active: false },
  ];

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container container">
        <div className="navbar-logo" onClick={(e) => handleNavClick(e, 'home')} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">C&C</span>
          <div className="logo-text">
            <h2>Core & Creative</h2>
            <p>COLOURING LANDMARKS</p>
          </div>
        </div>

        <div className="navbar-links desktop-only">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.targetId ? `#${link.targetId}` : '#'}
              className={link.active ? 'active' : ''}
              onClick={(e) => handleNavClick(e, link.targetId)}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="navbar-actions desktop-only">
          <button className="btn-primary" onClick={(e) => handleNavClick(e, 'contact')}>Contact Us</button>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.targetId ? `#${link.targetId}` : '#'}
              className={link.active ? 'active' : ''}
              onClick={(e) => handleNavClick(e, link.targetId)}
            >
              {link.name}
            </a>
          ))}
          <button className="btn-primary" style={{ marginTop: '1rem', width: '100%' }} onClick={(e) => handleNavClick(e, 'contact')}>Contact Us</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
