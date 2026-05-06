import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Velonix</div>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => scrollToSection('home')}>Asosiy</a></li>
          <li><a href="#about" onClick={() => scrollToSection('about')}>Men haqimda</a></li>
          <li><a href="#services" onClick={() => scrollToSection('services')}>Xizmatlar</a></li>
          <li><a href="#work" onClick={() => scrollToSection('work')}>Ishlar</a></li>
          <li><a href="#clients" onClick={() => scrollToSection('clients')}>Sharhlar</a></li>
          <li><a href="#contact" onClick={() => scrollToSection('contact')}>Aloqa</a></li>
        </ul>
      </div>
    </nav>
  );
}
