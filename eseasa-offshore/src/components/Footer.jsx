// Footer.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-sections">
          <div className="footer-section">
            <h3>ESEASA Offshore</h3>
            <p>Soluciones integrales en ingeniería y servicios offshore con los más altos estándares de calidad.</p>
          </div>

          <div className="footer-section">
            <h3>Enlaces</h3>
            <p><a href="/">Inicio</a></p>
            <p><a href="/about">Nosotros</a></p>
            <p><a href="/services">Servicios</a></p>
            <p><a href="/contact">Contacto</a></p>
          </div>

          <div className="footer-section">
            <h3>Contacto</h3>
            <p>📞 +52 (938) 123-4567</p>
            <p>contacto@eseasa.com.mx</p>
            <p>📍 Anahuac, Pueblo Viejo</p>
            <p>
              <a href="https://instagram.com/tuusuario" target="_blank" rel="noopener noreferrer">
                Instagram <FontAwesomeIcon icon={faInstagram} />
              </a>
            </p>
          </div>
        </div>

        <div className="footer-logo">
          <img src="/eseasa-logo.png" alt="ESEASA Offshore Logo" />
        </div>
      </div>

      <div className="footer-bottom">
        <p>© ESEASA OFFSHORE 2026. Derechos Reservados</p>
      </div>
    </footer>
  );
}
