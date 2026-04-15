import React from 'react';
import { motion } from 'framer-motion';
import './OurServices.css';

type ServiceItem = {
  title: string;
  description: string;
  price: string;
};

const services: ServiceItem[] = [
  {
    title: 'Coafură de Nuntă',
    description: 'Coafuri elegante și romantice pentru cea mai specială zi din viața ta.',
    price: 'de la 120 RON',
  },
  {
    title: 'Coafură de Eveniment',
    description: 'Look-uri sofisticate pentru orice ocazie specială.',
    price: 'de la 100 RON',
  },
  {
    title: 'Coafură de Zi cu Zi',
    description: 'Stiluri moderne și practice pentru viața de zi cu zi.',
    price: 'de la 80 RON',
  },
  {
    title: 'Machiaj de Nuntă',
    description: 'Machiaj rezistent și rafinat pentru mirese.',
    price: 'de la 150 RON',
  },
  {
    title: 'Machiaj de Eveniment',
    description: 'Machiaj profesional pentru petreceri și evenimente.',
    price: 'de la 130 RON',
  },
  {
    title: 'Machiaj de Zi cu Zi',
    description: 'Machiaj natural și fresh pentru fiecare zi.',
    price: 'de la 110 RON',
  },
];

const OurServices: React.FC = () => {
  return (
    <section className="services-section">
      <div className="services-container">
        <motion.p
          className="services-quote"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          „Fiecare femeie merită să se simtă extraordinară — noi transformăm acea dorință în
          realitate.”
        </motion.p>

        <motion.h2
          className="services-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          Serviciile noastre
        </motion.h2>

        <div className="services-grid">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true, amount: 0.25 }}
            >
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <span className="service-price">{service.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
