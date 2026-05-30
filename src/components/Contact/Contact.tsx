import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useContact } from '../../hooks/useContact';
import SuccessNotify from '../shared/SuccessNotify/SuccessNotify';
import BackButton from '../shared/BackButton/BackButton';
import './Contact.css';

const Contact: React.FC = () => {
  const {
    name,
    setName,
    phone,
    setPhone,
    message,
    setMessage,
    gdprAccepted,
    setGdprAccepted,
    isSent,
    closeSent,
    isSending,
    sendError,
    canSend,
    onSubmit,
  } = useContact();

  return (
    <div className="contact-page">
      <BackButton />
      <div className="contact-container">
        <SuccessNotify message="Mulțumim! Mesajul a fost trimis." visible={isSent} onClose={closeSent} duration={2500} />
        <motion.h1
          className="contact-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact
        </motion.h1>
        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Ne bucurăm să te auzim. Scrie-ne sau vizitează-ne la salon.
        </motion.p>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="contact-block">
              <h2 className="contact-block-title">Adresă</h2>
              <div className="contact-block-body">
                <div>Str. Libertatii nr. 10</div>
                <div>Iasi, Nicolina 2</div>
              </div>
            </div>

            <div className="contact-block">
              <h2 className="contact-block-title">Telefon</h2>
              <div className="contact-block-body">
                <a className="contact-link" href="tel:+40712345678">
                  Danuta: 0724067874
                </a>
                <a className="contact-link" href="tel:+40712345678">
                  Gabriela: 0754503773
                </a>
              </div>
            </div>

            <div className="contact-block">
              <h2 className="contact-block-title">Email</h2>
              <div className="contact-block-body">
                <a className="contact-link" href="mailto:neagudanuta11@gmail.com">
                  neagudanuta11@gmail.com
                </a>
                  <a className="contact-link" href="mailto:gabita.bucataru@gmail.com">
                  gabita.bucataru@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <label className="contact-field">
              <span className="contact-label">Nume</span>
              <input
                className="contact-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Numele tău"
              />
            </label>

            <label className="contact-field">
              <span className="contact-label">Telefon</span>
              <input
                className="contact-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+40 712 345 678"
              />
            </label>

            <label className="contact-field">
              <span className="contact-label">Mesaj</span>
              <textarea
                className="contact-input contact-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Scrie-ne un mesaj..."
              />
            </label>

            <label className="gdpr-consent">
              <input
                type="checkbox"
                className="gdpr-checkbox"
                checked={gdprAccepted}
                onChange={(e) => setGdprAccepted(e.target.checked)}
              />
              <span className="gdpr-text">
                Sunt de acord cu prelucrarea datelor mele personale conform{' '}
                <Link to="/politica-confidentialitate" className="gdpr-link" target="_blank" rel="noopener noreferrer">
                  Politicii de confidențialitate
                </Link>
                . *
              </span>
            </label>

            <button className="contact-submit" type="submit" disabled={!canSend}>
              {isSending ? 'Se trimite...' : 'Trimite mesajul'}
            </button>

            {sendError && <div className="contact-sent">{sendError}</div>}
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
