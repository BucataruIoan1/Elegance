import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useProgramare } from '../../hooks/useProgramare';
import ServiceBox from '../ServiceBox/ServiceBox';
import OccasionBox from '../OccasionBox/OccasionBox';
import BackButton from '../shared/BackButton/BackButton';
import './Programare.css';

const Programare: React.FC = () => {
  const {
    step,
    isConfirmed,
    progressIndex,
    stepSubtitle,
    serviceOptions,
    servicesLoading,
    servicesError,
    occasionOptions,
    occasionsLoading,
    occasionsError,
    calendarWeeks,
    monthLabel,
    canPrevMonth,
    canNextMonth,
    selectedDate,
    selectedDateLabel,
    slots,
    service,
    occasion,
    time,
    pulseTime,
    firstName,
    lastName,
    phone,
    notes,
    gdprAccepted,
    canConfirm,
    submitError,
    submitting,
    appointmentsLoading,
    appointmentsError,
    formattedAppointment,
    selectService,
    selectOccasion,
    selectDate,
    prevMonth,
    nextMonth,
    selectSlot,
    setFirstName,
    setLastName,
    setPhone,
    setNotes,
    setGdprAccepted,
    confirm,
    goBack,
  } = useProgramare();

  return (
    <div className="programare-page">
      <div className="programare-container">
        <motion.h1
          className="programare-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Programare
        </motion.h1>

        <motion.p
          className="programare-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {stepSubtitle}
        </motion.p>

        <div className="programare-steps">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={i <= progressIndex ? 'step-bar step-bar-active' : 'step-bar'}
            />
          ))}
        </div>

        <div className="programare-content">
          <AnimatePresence mode="wait">
            {isConfirmed ? (
              <motion.div
                key="confirmed"
                className="step-panel thankyou-panel"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="thankyou-title">Mulțumim!</h2>
                <p className="thankyou-subtitle">Programarea ta a fost înregistrată cu succes.</p>

                <div className="thankyou-details">
                  <div className="thankyou-line">
                    {service?.name} — {occasion?.name}
                  </div>
                  <div className="thankyou-line">{formattedAppointment}</div>
                  <div className="thankyou-name">
                    {firstName} {lastName}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                className="step-panel"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35 }}
              >
                {step === 0 && (
                  <>
                    <h2 className="step-title">Ce serviciu dorești?</h2>
                    {servicesError && <div className="step-help">{servicesError}</div>}
                    {!servicesLoading && !servicesError && serviceOptions.length === 0 && (
                      <div className="step-help">Nu există servicii disponibile.</div>
                    )}
                    <div className="service-boxes">
                      {serviceOptions.map((item) => (
                        <ServiceBox
                          key={item.id}
                          label={item.name}
                          selected={service?.id === item.id}
                          disabled={servicesLoading}
                          onClick={() => selectService(item)}
                        />
                      ))}
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2 className="step-title">Pentru ce ocazie?</h2>
                    {occasionsError && <div className="step-help">{occasionsError}</div>}
                    {!occasionsLoading && !occasionsError && occasionOptions.length === 0 && (
                      <div className="step-help">Nu există ocazii disponibile.</div>
                    )}
                    <div className="service-boxes service-boxes-occasions">
                      {occasionOptions.map((item) => (
                        <OccasionBox
                          key={item.id}
                          label={item.name}
                          selected={occasion?.id === item.id}
                          disabled={occasionsLoading}
                          onClick={() => selectOccasion(item)}
                        />
                      ))}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="step-title">Alege data și ora</h2>

                    <div className="datetime-layout">
                      <div className="calendar-card" aria-label="Calendar">
                        <div className="calendar-header">
                          <button
                            type="button"
                            className="calendar-nav"
                            disabled={!canPrevMonth}
                            onClick={prevMonth}
                          >
                            ‹
                          </button>
                          <div className="calendar-month">{monthLabel}</div>
                          <button
                            type="button"
                            className="calendar-nav"
                            disabled={!canNextMonth}
                            onClick={nextMonth}
                          >
                            ›
                          </button>
                        </div>

                        <div className="calendar-weekdays" aria-hidden="true">
                          <div className="calendar-weekday">lu</div>
                          <div className="calendar-weekday">ma</div>
                          <div className="calendar-weekday">mi</div>
                          <div className="calendar-weekday">jo</div>
                          <div className="calendar-weekday">vi</div>
                          <div className="calendar-weekday">sâ</div>
                          <div className="calendar-weekday">du</div>
                        </div>

                        <div className="calendar-grid" role="grid">
                          {calendarWeeks.flat().map((cell) => (
                            <button
                              key={cell.key}
                              type="button"
                              className={[
                                'calendar-day',
                                cell.inMonth ? '' : 'calendar-day-outside',
                                cell.disabled ? 'calendar-day-disabled' : '',
                                cell.selected ? 'calendar-day-selected' : '',
                              ].join(' ').trim()}
                              disabled={cell.disabled}
                              onClick={() => selectDate(cell.date)}
                            >
                              <span className="calendar-day-number">{cell.dayNumber}</span>
                              {cell.availability && (
                                <span
                                  className={[
                                    'calendar-dot',
                                    cell.availability === 'full' ? 'calendar-dot-full' : 'calendar-dot-available',
                                  ].join(' ')}
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="slots-panel">
                        {selectedDate ? (
                          <>
                            <div className="slots-date">{selectedDateLabel}</div>
                            {appointmentsLoading && <div className="step-help">Se încarcă intervalele...</div>}
                            {appointmentsError && <div className="step-help">{appointmentsError}</div>}
                            {!appointmentsLoading && !appointmentsError && slots.length === 0 && (
                              <div className="step-help">Nu există intervale disponibile.</div>
                            )}
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={selectedDate.getTime()}
                                className="slots"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.4 }}
                              >
                                {slots.map((slot) => {
                                  const selected = time === slot;
                                  const pulsing = pulseTime === slot;
                                  return (
                                    <button
                                      key={slot}
                                      type="button"
                                      className={[
                                        'slot-btn',
                                        selected ? 'slot-btn-selected' : '',
                                        pulsing ? 'slot-btn-pulse' : '',
                                      ].join(' ').trim()}
                                      disabled={appointmentsLoading}
                                      onClick={() => selectSlot(slot)}
                                    >
                                      {slot}
                                    </button>
                                  );
                                })}
                              </motion.div>
                            </AnimatePresence>
                          </>
                        ) : (
                          null
                        )}
                      </div>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="step-title">Datele tale</h2>
                    <div className="form-grid">
                      <label className="field">
                        <span className="field-label">Nume *</span>
                        <input
                          className="field-input"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Popescu"
                        />
                      </label>

                      <label className="field">
                        <span className="field-label">Prenume *</span>
                        <input
                          className="field-input"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Maria"
                        />
                      </label>

                      <label className="field">
                        <span className="field-label">Telefon *</span>
                        <input
                          className="field-input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="07xx xxx xxx"
                        />
                      </label>

                      <label className="field field-span">
                        <span className="field-label">Detalii (opțional)</span>
                        <textarea
                          className="field-input field-textarea"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Preferințe, mențiuni..."
                        />
                      </label>
                    </div>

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

                    <button
                      type="button"
                      className="confirm-btn"
                      disabled={!canConfirm || submitting}
                      onClick={confirm}
                    >
                      Confirmă programarea
                    </button>
                    {submitError && <div className="step-help">{submitError}</div>}
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {(step > 0 || isConfirmed) && (
          <BackButton onClick={isConfirmed ? undefined : goBack} />
        )}
      </div>
    </div>
  );
};

export default Programare;
