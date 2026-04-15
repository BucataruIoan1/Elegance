import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './PageNotFound.css';

const PageNotFound: React.FC = () => {
  return (
    <div className="page-not-found">
      <div className="page-not-found-container">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="page-not-found-code">404</div>
          <h1 className="page-not-found-title">Pagina nu a fost găsită</h1>
          <p className="page-not-found-subtitle">Link-ul pe care l-ai accesat nu există sau a fost mutat.</p>
          <Link to="/" className="page-not-found-link">
            Acasă
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default PageNotFound;
