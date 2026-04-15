import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useNavbar } from '../../hooks/useNavbar';
import './Navbar.css';

const navLinks = [
  { title: "Acasă", href: "/" },
  { title: "Galerie", href: "/galery" },
  { title: "Programare", href: "/programare" },
  { title: "Dashboard", href: "/dashboard/login" },
  { title: "Contact", href: "/contact" },
];

const menuVars = {
  initial: {
    clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)",
  },
  animate: {
    clipPath: "circle(150% at calc(100% - 3rem) 2.5rem)",
    transition: {
      duration: 0.6,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
  exit: {
    clipPath: "circle(0% at calc(100% - 3rem) 2.5rem)",
    transition: {
      duration: 0.6,
      ease: [0.76, 0, 0.24, 1] as const,
      delay: 0.2,
    },
  },
};

const Navbar: React.FC = () => {
  const { isOpen, toggleMenu, closeMenu, idleColor, activeColor } = useNavbar();
  const navigate = useNavigate();
  const location = useLocation();

  const onNavClick = React.useCallback(
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      closeMenu();

      if (href === location.pathname) {
        navigate(href, { state: { programareResetKey: Date.now() } });
        return;
      }

      if (href === '/programare') {
        navigate(href, { state: { programareResetKey: Date.now() } });
        return;
      }

      navigate(href);
    },
    [closeMenu, location.pathname, navigate],
  );

  return (
    <>
      <header className="navbar-header">
        <Link
          to="/"
          className="logo"
          style={{ color: isOpen ? activeColor : idleColor }}
          onClick={closeMenu}
        >
          ELEGANCE
        </Link>
        <button 
          className="menu-btn" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <motion.span 
            className="menu-line"
            animate={
              isOpen
                ? { rotate: 45, y: 11.5, backgroundColor: activeColor }
                : { rotate: 0, y: 0, backgroundColor: idleColor }
            }
            transition={{ duration: 0.3 }}
          ></motion.span>
          
          <motion.span 
            className="menu-line"
            animate={isOpen ? { opacity: 0 } : { opacity: 1, backgroundColor: idleColor }}
            transition={{ duration: 0.3 }}
          ></motion.span>
          
          <motion.span 
            className="menu-line"
            animate={
              isOpen
                ? { rotate: -45, y: -11.5, backgroundColor: activeColor }
                : { rotate: 0, y: 0, backgroundColor: idleColor }
            }
            transition={{ duration: 0.3 }}
          ></motion.span>
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="menu-overlay"
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="menu-links-container">
              {navLinks.map((link, i) => (
                <div key={i} style={{ overflow: 'hidden' }}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.37, 0, 0.63, 1] }}
                  >
                    <Link 
                      to={link.href} 
                      onClick={onNavClick(link.href)}
                      className="menu-link"
                    >
                      {link.title}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
