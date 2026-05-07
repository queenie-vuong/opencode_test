import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
    >
      <div className="navbar__brand">HY3</div>
      <div className="navbar__links">
        <Link to="hero" smooth={true} duration={500} className="navbar__link">Home</Link>
        <Link to="about" smooth={true} duration={500} className="navbar__link">About</Link>
        <Link to="services" smooth={true} duration={500} className="navbar__link">Services</Link>
        <Link to="testimonials" smooth={true} duration={500} className="navbar__link">Testimonials</Link>
        <Link to="contact" smooth={true} duration={500} className="navbar__link">Contact</Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
