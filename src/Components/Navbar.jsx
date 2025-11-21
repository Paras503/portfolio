import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar({ activeSection, setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ['About', 'Resume', 'Portfolio', 'Blog', 'Contact'];

  return (
    <nav className="navbar">
      <button 
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>
      <div className="nav-links">
        {navItems.map(item => (
          <button
            key={item}
            onClick={() => {
              setActiveSection(item.toLowerCase());
              setMenuOpen(false);
            }}
            className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}