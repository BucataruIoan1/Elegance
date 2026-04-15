import { useTimePicker } from '../../hooks/useTimePicker';

type TimePicker24Props = {
  value: string;
  onChange: (time: string) => void;
  className?: string;
};

const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const minutes = Array.from({ length: 12 }, (_, i) => (i * 5).toString().padStart(2, '0'));

const TimePicker24 = ({ value, onChange, className }: TimePicker24Props) => {
  const { open, toggleOpen, ref, hour, minute, displayValue, rootClassName, selectHour, selectMinute } = useTimePicker({
    value,
    onChange,
    className,
  });

  return (
    <div ref={ref} className={rootClassName}>
      <button type="button" onClick={toggleOpen} className="timepicker-trigger">
        <span className="timepicker-icon" aria-hidden="true">
          <ClockIcon />
        </span>
        <span className="timepicker-value">{displayValue}</span>
      </button>

      {open && (
        <div className="timepicker-popover">
          <div className="timepicker-col">
            <div className="timepicker-col-header">Ora</div>
            <div className="timepicker-list">
              {hours.map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => selectHour(h)}
                  className={h === hour ? 'timepicker-option timepicker-option-active' : 'timepicker-option'}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          <div className="timepicker-col timepicker-col-right">
            <div className="timepicker-col-header">Min</div>
            <div className="timepicker-list">
              {minutes.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => selectMinute(m)}
                  className={m === minute ? 'timepicker-option timepicker-option-active' : 'timepicker-option'}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimePicker24;

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z" />
    <path d="M12 6v6l4 2" />
  </svg>
);
