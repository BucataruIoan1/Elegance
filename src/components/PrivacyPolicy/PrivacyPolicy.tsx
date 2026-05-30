import React from 'react';
import { motion } from 'framer-motion';
import BackButton from '../shared/BackButton/BackButton';
import './PrivacyPolicy.css';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="privacy-page">
      <BackButton />
      <div className="privacy-container">
        <motion.h1
          className="privacy-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Politica de confidențialitate
        </motion.h1>

        <motion.p
          className="privacy-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Protejarea datelor tale personale este importantă pentru noi. Mai jos găsești
          informații despre modul în care colectăm, folosim și protejăm datele tale.
        </motion.p>

        <motion.div
          className="privacy-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <section className="privacy-section">
            <h2 className="privacy-section-title">1. Ce date colectăm</h2>
            <p className="privacy-text">Colectăm doar datele necesare pentru a-ți oferi serviciile noastre:</p>
            <ul className="privacy-list">
              <li>Nume și prenume</li>
              <li>Număr de telefon</li>
              <li>Detalii privind programarea (serviciu, ocazie, dată, oră)</li>
              <li>Mesajele trimise prin formularul de contact</li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">2. Scopul prelucrării</h2>
            <p className="privacy-text">Folosim datele tale exclusiv pentru:</p>
            <ul className="privacy-list">
              <li>Gestionarea și confirmarea programărilor</li>
              <li>Contactarea ta în legătură cu o programare sau o solicitare</li>
              <li>Răspunsul la mesajele trimise prin formularul de contact</li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">3. Temeiul legal</h2>
            <p className="privacy-text">
              Prelucrarea datelor se bazează pe consimțământul tău, exprimat la momentul completării
              formularelor de programare sau de contact, în conformitate cu Regulamentul (UE) 2016/679 (GDPR).
            </p>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">4. Cât timp păstrăm datele</h2>
            <p className="privacy-text">
              Păstrăm datele tale doar atât timp cât este necesar pentru îndeplinirea scopurilor
              menționate sau până când îți retragi consimțământul.
            </p>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">5. Drepturile tale</h2>
            <p className="privacy-text">Conform GDPR, ai următoarele drepturi:</p>
            <ul className="privacy-list">
              <li>Dreptul de acces la datele tale</li>
              <li>Dreptul la rectificarea datelor incorecte</li>
              <li>Dreptul la ștergerea datelor („dreptul de a fi uitat”)</li>
              <li>Dreptul de a-ți retrage consimțământul în orice moment</li>
              <li>Dreptul de a depune o plângere la autoritatea de supraveghere</li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2 className="privacy-section-title">6. Contact</h2>
            <p className="privacy-text">
              Pentru orice solicitare privind datele tale personale, ne poți contacta la:
            </p>
            <ul className="privacy-list">
              <li>
                Email:{' '}
                <a className="privacy-link" href="mailto:neagudanuta11@gmail.com">
                  neagudanuta11@gmail.com
                </a>
              </li>
              <li>
                Email:{' '}
                <a className="privacy-link" href="mailto:gabita.bucataru@gmail.com">
                  gabita.bucataru@gmail.com
                </a>
              </li>
              <li>Telefon: 0724067874 / 0754503773</li>
            </ul>
          </section>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
