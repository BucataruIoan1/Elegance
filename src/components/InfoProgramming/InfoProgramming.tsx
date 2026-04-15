import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './InfoProgramming.css';

const InfoProgramming: React.FC = () => {
  return (
    <section className="info-programming">
      <div className="info-programming-inner">
        <motion.h2
          className="info-programming-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          Pregătită pentru o transformare?
        </motion.h2>

        <motion.p
          className="info-programming-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          Programează-te online și lasă-ne pe noi să ne ocupăm de restul.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <Link className="info-programming-cta" to="/programare">
            Programează-te acum
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default InfoProgramming;
