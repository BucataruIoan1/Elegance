import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './HomePage.css';
import heroImage from '../../assets/hero-salon.jpg';
import OurServices from '../OurServices/OurServices';
import Galery from '../Galery/Galery';
import InfoProgramming from '../InfoProgramming/InfoProgramming';

const HomePage: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <div className="homepage">
      <main className="hero">
        <div className="hero-background" style={{ backgroundImage: `url(${heroImage})` }}>
          <div className="overlay"></div>
        </div>
        
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 60 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }} 
          >
            <span className="title-line">Frumusețea</span>
            <span className="title-line">începe aici</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.6 }} 
          >
            Coafură și machiaj profesional pentru fiecare moment important din viața ta.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.9 }} 
          >
            <Link to="/programare" className="cta-button">
              Programează-te
            </Link> 
          </motion.div>
        </div>
      </main>
      <OurServices />
      <Galery />
      <InfoProgramming />
      <footer className="homepage-footer">
        <div className="footer-inner">
          <div className="footer-brand">ELEGANCE</div>
          <nav className="footer-links" aria-label="Footer">
            <Link className="footer-link" to="/galery">
              Galerie
            </Link>
            <Link className="footer-link" to="/programare">
              Programare
            </Link>
            <Link className="footer-link" to="/contact">
              Contact
            </Link>
            <Link className="footer-link" to="/politica-confidentialitate">
              Politica de confidențialitate
            </Link>
          </nav>
          <div className="footer-copy">© {year} Elegance Salon</div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
