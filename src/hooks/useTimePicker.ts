import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type UseTimePickerArgs = {
  value: string;
  onChange: (time: string) => void;
  className?: string;
};

type UseTimePickerResult = {
  open: boolean;
  toggleOpen: () => void;
  ref: React.RefObject<HTMLDivElement | null>;
  hour: string;
  minute: string;
  displayValue: string;
  rootClassName: string;
  selectHour: (h: string) => void;
  selectMinute: (m: string) => void;
};

export const useTimePicker = ({ value, onChange, className }: UseTimePickerArgs): UseTimePickerResult => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pickedHourRef = useRef(false);
  const pickedMinuteRef = useRef(false);

  const displayValue = useMemo(() => {
    return typeof value === 'string' && value.trim() ? value : '09:00';
  }, [value]);

  const { hour, minute } = useMemo(() => {
    const safe = /^\d{2}:\d{2}$/.test(displayValue) ? displayValue : '09:00';
    const [h = '09', m = '00'] = safe.split(':');
    return { hour: h, minute: m };
  }, [displayValue]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    pickedHourRef.current = false;
    pickedMinuteRef.current = false;
  }, [open]);

  const selectHour = useCallback(
    (h: string) => {
      onChange(`${h}:${minute}`);
      pickedHourRef.current = true;
      if (pickedMinuteRef.current) setOpen(false);
    },
    [minute, onChange],
  );

  const selectMinute = useCallback(
    (m: string) => {
      onChange(`${hour}:${m}`);
      pickedMinuteRef.current = true;
      if (pickedHourRef.current) setOpen(false);
    },
    [hour, onChange],
  );

  const toggleOpen = useCallback(() => setOpen((v) => !v), []);

  const rootClassName = useMemo(() => ['timepicker-root', className].filter(Boolean).join(' '), [className]);

  return { open, toggleOpen, ref, hour, minute, displayValue, rootClassName, selectHour, selectMinute };
};

