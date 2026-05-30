import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { appointmentsService, type EleganceAppointment } from '../services/appointmentsService';
import { type EleganceOccasion, occasionsService } from '../services/occasionsService';
import { type EleganceService, servicesService } from '../services/servicesService';

type CalendarCell = {
  date: Date;
  key: string;
  dayNumber: number;
  inMonth: boolean;
  disabled: boolean;
  selected: boolean;
  availability: 'available' | 'full' | null;
};

type UseProgramareResult = {
  step: number;
  isConfirmed: boolean;
  progressIndex: number;
  stepSubtitle: string;
  serviceOptions: readonly EleganceService[];
  servicesLoading: boolean;
  servicesError: string | null;
  occasionOptions: readonly EleganceOccasion[];
  occasionsLoading: boolean;
  occasionsError: string | null;
  calendarWeeks: CalendarCell[][];
  monthLabel: string;
  canPrevMonth: boolean;
  canNextMonth: boolean;
  selectedDate: Date | null;
  selectedDateLabel: string;
  slots: string[];
  service: EleganceService | null;
  occasion: EleganceOccasion | null;
  time: string | null;
  pulseTime: string | null;
  firstName: string;
  lastName: string;
  phone: string;
  notes: string;
  gdprAccepted: boolean;
  canConfirm: boolean;
  submitError: string | null;
  submitting: boolean;
  appointmentsLoading: boolean;
  appointmentsError: string | null;
  formattedAppointment: string;
  selectService: (value: EleganceService) => void;
  selectOccasion: (value: EleganceOccasion) => void;
  selectDate: (value: Date) => void;
  prevMonth: () => void;
  nextMonth: () => void;
  selectSlot: (slot: string) => void;
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setPhone: (value: string) => void;
  setNotes: (value: string) => void;
  setGdprAccepted: (value: boolean) => void;
  confirm: () => Promise<void>;
  goBack: () => void;
};

const buildSlots = (): string[] => {
  const slotStart = 5 * 60;
  const slotEnd = 17 * 60;
  const step = 90;
  const slots: string[] = [];

  for (let minutes = slotStart; minutes <= slotEnd; minutes += step) {
    const h = String(Math.floor(minutes / 60)).padStart(2, '0');
    const m = String(minutes % 60).padStart(2, '0');
    slots.push(`${h}:${m}`);
  }

  return slots;
};

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

const toDateKey = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const addMonths = (d: Date, months: number) => {
  const next = new Date(d);
  next.setMonth(next.getMonth() + months);
  return next;
};

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const mondayIndex = (jsDay: number) => (jsDay + 6) % 7;

const parseTime = (value: string) => {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;
  return { hours, minutes };
};

const buildAppointmentDateTimeIso = (selectedDate: Date, time: string) => {
  const parsed = parseTime(time);
  if (!parsed) return null;
  const dateOnly = toDateKey(selectedDate);
  const hh = String(parsed.hours).padStart(2, '0');
  const mm = String(parsed.minutes).padStart(2, '0');
  return `${dateOnly}T${hh}:${mm}:00`;
};

export const useProgramare = (): UseProgramareResult => {
  const location = useLocation();
  const [step, setStep] = useState(0);
  const [service, setService] = useState<EleganceService | null>(null);
  const [occasion, setOccasion] = useState<EleganceOccasion | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [pulseTime, setPulseTime] = useState<string | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  const [appointmentsError, setAppointmentsError] = useState<string | null>(null);
  const [appointmentsByDate, setAppointmentsByDate] = useState<readonly EleganceAppointment[]>([]);
  const [dayAvailabilityByKey, setDayAvailabilityByKey] = useState<Record<string, boolean>>({});
  const [serviceOptions, setServiceOptions] = useState<readonly EleganceService[]>([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState<string | null>(null);
  const [occasionOptions, setOccasionOptions] = useState<readonly EleganceOccasion[]>([]);
  const [occasionsLoading, setOccasionsLoading] = useState(false);
  const [occasionsError, setOccasionsError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;

    servicesService
      .getAll()
      .then((items) => {
        if (!alive) return;
        setServiceOptions(items);
      })
      .catch(() => {
        if (!alive) return;
        setServiceOptions([]);
        setServicesError('Nu am putut încărca serviciile.');
      })
      .finally(() => {
        if (!alive) return;
        setServicesLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const today = useMemo(() => startOfDay(new Date()), []);
  const maxDate = useMemo(() => addMonths(today, 12), [today]);
  const [monthCursor, setMonthCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  useEffect(() => {
    const state = (location.state ?? {}) as Record<string, unknown>;
    const resetKey = state.programareResetKey;
    if (!resetKey) return;

    setStep(0);
    setService(null);
    setOccasion(null);
    setOccasionOptions([]);
    setOccasionsLoading(false);
    setOccasionsError(null);
    setSelectedDate(null);
    setTime(null);
    setPulseTime(null);
    setFirstName('');
    setLastName('');
    setPhone('');
    setNotes('');
    setGdprAccepted(false);
    setIsConfirmed(false);
    setSubmitting(false);
    setSubmitError(null);
    setAppointmentsLoading(false);
    setAppointmentsError(null);
    setAppointmentsByDate([]);
    setDayAvailabilityByKey({});
    setMonthCursor(new Date(today.getFullYear(), today.getMonth(), 1));
  }, [location.state, today]);

  const slots = useMemo(() => buildSlots(), []);
  const bookedTimesForSelectedDate = useMemo(() => {
    const set = new Set<string>();
    for (const a of appointmentsByDate) {
      const raw = a.dateAppointment;
      if (typeof raw !== 'string') continue;
      const timePart = raw.length >= 16 ? raw.slice(11, 16) : '';
      if (timePart) set.add(timePart);
    }
    return set;
  }, [appointmentsByDate]);

  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];
    return slots.filter((s) => !bookedTimesForSelectedDate.has(s));
  }, [bookedTimesForSelectedDate, selectedDate, slots]);

  const progressIndex = isConfirmed ? 3 : step;

  const phoneOk = useMemo(() => {
    const normalized = phone.trim();
    if (!normalized) return false;
    const digits = normalized.replace(/\D/g, '');
    return digits.length >= 7;
  }, [phone]);

  const canConfirm = Boolean(firstName.trim() && lastName.trim() && phoneOk && service && occasion && selectedDate && time && gdprAccepted);

  const formattedAppointment = useMemo(() => {
    if (!selectedDate || !time) return '';
    const dateText = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }).format(
      selectedDate,
    );
    return `${dateText}, ora ${time}`;
  }, [selectedDate, time]);

  const selectedDateLabel = useMemo(() => {
    if (!selectedDate) return '';
    return new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' }).format(selectedDate);
  }, [selectedDate]);

  const monthLabel = useMemo(() => {
    return new Intl.DateTimeFormat('ro-RO', { month: 'long', year: 'numeric' }).format(monthCursor);
  }, [monthCursor]);

  const canPrevMonth = useMemo(() => {
    const prev = new Date(monthCursor.getFullYear(), monthCursor.getMonth() - 1, 1);
    return prev.getFullYear() > today.getFullYear() || (prev.getFullYear() === today.getFullYear() && prev.getMonth() >= today.getMonth());
  }, [monthCursor, today]);

  const canNextMonth = useMemo(() => {
    const next = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 1);
    return (
      next.getFullYear() < maxDate.getFullYear() ||
      (next.getFullYear() === maxDate.getFullYear() && next.getMonth() <= maxDate.getMonth())
    );
  }, [maxDate, monthCursor]);

  const calendarWeeks = useMemo(() => {
    const monthStart = new Date(monthCursor.getFullYear(), monthCursor.getMonth(), 1);
    const leading = mondayIndex(monthStart.getDay());
    const gridStart = new Date(monthStart);
    gridStart.setDate(monthStart.getDate() - leading);

    const weeks: CalendarCell[][] = [];
    for (let w = 0; w < 6; w += 1) {
      const week: CalendarCell[] = [];
      for (let i = 0; i < 7; i += 1) {
        const d = new Date(gridStart);
        d.setDate(gridStart.getDate() + w * 7 + i);
        const inMonth = d.getMonth() === monthCursor.getMonth() && d.getFullYear() === monthCursor.getFullYear();
        const disabled = d < today || d > maxDate;
        const selected = Boolean(selectedDate && sameDay(d, selectedDate));
        const key = toDateKey(d);
        const availability =
          inMonth && !disabled
            ? dayAvailabilityByKey[key]
              ? 'full'
              : 'available'
            : null;
        week.push({
          date: d,
          key,
          dayNumber: d.getDate(),
          inMonth,
          disabled,
          selected,
          availability,
        });
      }
      weeks.push(week);
    }
    return weeks;
  }, [dayAvailabilityByKey, maxDate, monthCursor, selectedDate, today]);

  const stepSubtitle = useMemo(() => {
    if (isConfirmed) return 'Programarea ta a fost înregistrată cu succes.';
    if (step === 0) {
      if (servicesLoading) return 'Se încarcă serviciile...';
      return 'Alege tipul de serviciu pentru a începe.';
    }
    if (step === 1) {
      if (occasionsLoading) return 'Se încarcă ocaziile...';
      return 'Selectează ocazia.';
    }
    if (step === 2) return 'Alege o zi și un interval orar disponibil.';
    return 'Completează datele pentru confirmare.';
  }, [isConfirmed, occasionsLoading, servicesLoading, step]);

  const selectService = (value: EleganceService) => {
    setService(value);
    setOccasion(null);
    setOccasionOptions([]);
    setOccasionsLoading(true);
    setOccasionsError(null);
    setSelectedDate(null);
    setTime(null);
    setSubmitError(null);
    setStep(1);
  };

  const selectOccasion = (value: EleganceOccasion) => {
    setOccasion(value);
    setSelectedDate(null);
    setTime(null);
    setSubmitError(null);
    setAppointmentsError(null);
    setAppointmentsByDate([]);
    setDayAvailabilityByKey({});
    setStep(2);
  };

  useEffect(() => {
    if (!service || !occasionsLoading) return;
    let alive = true;

    occasionsService
      .getByServiceId(service.id)
      .then((items) => {
        if (!alive) return;
        setOccasionOptions(items);
      })
      .catch(() => {
        if (!alive) return;
        setOccasionOptions([]);
        setOccasionsError('Nu am putut încărca ocaziile.');
      })
      .finally(() => {
        if (!alive) return;
        setOccasionsLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [occasionsLoading, service]);

  const selectDate = (value: Date) => {
    setSelectedDate(value);
    setMonthCursor(new Date(value.getFullYear(), value.getMonth(), 1));
    setTime(null);
    setSubmitError(null);
    setAppointmentsError(null);
    setAppointmentsByDate([]);
  };

  useEffect(() => {
    if (!service || step !== 2) {
      setDayAvailabilityByKey({});
      return;
    }

    let alive = true;
    const fromDate = new Date(monthCursor.getFullYear(), monthCursor.getMonth(), 1);
    const toDate = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 0);
    const from = toDateKey(fromDate);
    const to = toDateKey(toDate);

    appointmentsService
      .getDayAvailability(service.id, from, to)
      .then((items) => {
        if (!alive) return;
        const next: Record<string, boolean> = {};
        for (const item of items) {
          const raw = typeof item?.date === 'string' ? item.date : String(item?.date ?? '');
          const key = raw.length >= 10 ? raw.slice(0, 10) : raw;
          if (!key) continue;
          next[key] = Boolean(item.isFullyBooked);
        }
        setDayAvailabilityByKey(next);
      })
      .catch(() => {
        if (!alive) return;
        setDayAvailabilityByKey({});
      });

    return () => {
      alive = false;
    };
  }, [monthCursor, service, step]);

  const selectSlot = (slot: string) => {
    if (!selectedDate) return;
    setTime(slot);
    setPulseTime(slot);
    window.setTimeout(() => setPulseTime(null), 420);
    setSubmitError(null);
    setStep(3);
  };

  useEffect(() => {
    if (!service || step !== 2 || !selectedDate) return;
    let alive = true;
    setAppointmentsLoading(true);
    setAppointmentsError(null);
    const date = toDateKey(selectedDate);

    appointmentsService
      .getByServiceIdAndDate(service.id, date)
      .then((items) => {
        if (!alive) return;
        setAppointmentsByDate(items);
      })
      .catch(() => {
        if (!alive) return;
        setAppointmentsByDate([]);
        setAppointmentsError('Nu am putut încărca intervalele disponibile.');
      })
      .finally(() => {
        if (!alive) return;
        setAppointmentsLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [selectedDate, service, step]);

  const prevMonth = () => {
    if (!canPrevMonth) return;
    setMonthCursor((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    if (!canNextMonth) return;
    setMonthCursor((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1));
  };

  const confirm = async () => {
    if (!canConfirm) return;
    if (!service || !occasion || !selectedDate || !time) return;

    const dateAppointment = buildAppointmentDateTimeIso(selectedDate, time);
    if (!dateAppointment) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      await appointmentsService.create({
        serviceId: service.id,
        occasionId: occasion.id,
        dateAppointment,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim() ? phone.trim() : null,
        details: notes.trim() ? notes.trim() : null,
        isGdprAccepted: gdprAccepted,
      });
      setIsConfirmed(true);
    } catch {
      setSubmitError('Nu am putut crea programarea. Încearcă din nou.');
    } finally {
      setSubmitting(false);
    }
  };

  const goBack = () => {
    setStep((s) => Math.max(0, s - 1));
  };

  return {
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
    slots: selectedDate ? availableSlots : slots,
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
  };
};
