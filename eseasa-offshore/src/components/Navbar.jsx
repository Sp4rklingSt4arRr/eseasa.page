import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/eseasa-logo.png" alt="ESEASA Offshore Logo" />
      </div>

      {/* Botón hamburguesa */}
      <button className="hamburger" onClick={toggleMenu}>
        <span className={isMenuOpen ? 'line line1 active' : 'line line1'}></span>
        <span className={isMenuOpen ? 'line line2 active' : 'line line2'}></span>
        <span className={isMenuOpen ? 'line line3 active' : 'line line3'}></span>
      </button>

      <ul className={isMenuOpen ? 'navbar-links active' : 'navbar-links'}>
        <li><a href="/" onClick={toggleMenu}>Inicio</a></li>
        <li><a href="/about" onClick={toggleMenu}>Nosotros</a></li>
        <li><a href="/services" onClick={toggleMenu}>Servicios</a></li>
        <li><a href="/jobs" onClick={toggleMenu}>Vacantes</a></li>
        <li><a href="/contact" onClick={toggleMenu}>Contacto</a></li>
      </ul>
    </nav>
  );
}