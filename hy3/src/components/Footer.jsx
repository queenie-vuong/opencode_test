import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__brand">
          <h3>HY3</h3>
          <p>Marketing redefined.</p>
        </div>
        <div className="footer__links">
          <Link to="hero" smooth={true} duration={500}>Home</Link>
          <Link to="about" smooth={true} duration={500}>About</Link>
          <Link to="services" smooth={true} duration={500}>Services</Link>
          <Link to="contact" smooth={true} duration={500}>Contact</Link>
        </div>
        <div className="footer__social">
          <a href="#" aria-label="Twitter">𝕏</a>
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="LinkedIn">in</a>
        </div>
      </div>
      <div className="footer__bottom">
        <p>&copy; 2026 HY3. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
