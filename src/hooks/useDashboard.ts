import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { appointmentsService, type EleganceAppointment } from '../services/appointmentsService';
import { occasionsService, type EleganceOccasion } from '../services/occasionsService';
import { servicesService, type EleganceService } from '../services/servicesService';
import { authStore } from '../services/userService';
import { useDashboardSidebar } from './useDashboardSidebar';

type UseDashboardResult = {
  collapsed: boolean;
  setCollapsed: (value: boolean | ((prev: boolean) => boolean)) => void;
  toggleCollapsed: () => void;
  onLogout: () => void;
  services: readonly EleganceService[];
  servicesLoading: boolean;
  servicesError: string | null;
  selectedServiceId: number | null;
  setSelectedServiceId: (id: number) => void;
  countsByServiceId: Record<number, number>;
  selectedCount: number;
  selectedServiceName: string;
  appointments: readonly EleganceAppointment[];
  appointmentsLoading: boolean;
  appointmentsError: string | null;
  occasionsById: Record<number, EleganceOccasion>;
  editingId: number | null;
  deletingId: number | null;
  editDate: string;
  editTime: string;
  editOccasionId: number | null;
  setEditDate: (value: string) => void;
  setEditTime: (value: string) => void;
  setEditOccasionId: (value: number | null) => void;
  startEdit: (a: EleganceAppointment) => void;
  cancelEdit: () => void;
  startDelete: (id: number) => void;
  cancelDelete: () => void;
  saveEdit: () => Promise<void>;
  confirmDelete: (id: number) => Promise<void>;
  actionLoadingId: number | null;
  successNotifyVisible: boolean;
  successNotifyMessage: string;
  closeSuccessNotify: () => void;
  errorNotifyVisible: boolean;
  errorNotifyMessage: string;
  closeErrorNotify: () => void;
};

const formatTime = (iso: string) => {
  if (typeof iso !== 'string') return '';
  if (iso.length >= 16) return iso.slice(11, 16);
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
};

export const useDashboard = (): UseDashboardResult => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialCollapsed =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 720px)').matches
      : false;
  const { collapsed, setCollapsed, toggleCollapsed } = useDashboardSidebar(initialCollapsed);

  const [services, setServices] = useState<readonly EleganceService[]>([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const [countsByServiceId, setCountsByServiceId] = useState<Record<number, number>>({});

  const [appointments, setAppointments] = useState<readonly EleganceAppointment[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  const [appointmentsError, setAppointmentsError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);
  const [successNotifyVisible, setSuccessNotifyVisible] = useState(false);
  const [successNotifyMessage, setSuccessNotifyMessage] = useState('');
  const [errorNotifyVisible, setErrorNotifyVisible] = useState(false);
  const [errorNotifyMessage, setErrorNotifyMessage] = useState('');

  const [occasionsById, setOccasionsById] = useState<Record<number, EleganceOccasion>>({});

  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editOccasionId, setEditOccasionId] = useState<number | null>(null);

  useEffect(() => {
    const hasToken = Boolean(authStore.getAccessToken());
    if (!hasToken) {
      navigate('/dashboard/login', { replace: true });
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    let alive = true;
    Promise.resolve().then(() => {
      if (!alive) return;
      setServicesLoading(true);
      setServicesError(null);
    });

    servicesService
      .getAll()
      .then((items) => {
        if (!alive) return;
        setServices(items);
        if (items.length > 0) setSelectedServiceId(items[0].id);
      })
      .catch(() => {
        if (!alive) return;
        setServices([]);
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

  useEffect(() => {
    if (services.length === 0) return;
    let alive = true;

    Promise.all(
      services.map(async (s) => {
        const total = await appointmentsService.countByServiceId(s.id);
        return [s.id, total] as const;
      }),
    )
      .then((pairs) => {
        if (!alive) return;
        const next: Record<number, number> = {};
        for (const [id, total] of pairs) next[id] = total;
        setCountsByServiceId(next);
      })
      .catch(() => {
        if (!alive) return;
        setCountsByServiceId({});
      });

    return () => {
      alive = false;
    };
  }, [services]);

  useEffect(() => {
    if (!selectedServiceId) return;
    let alive = true;
    Promise.resolve().then(() => {
      if (!alive) return;
      setAppointmentsLoading(true);
      setAppointmentsError(null);
      setActionError(null);
      setEditingId(null);
      setDeletingId(null);
    });

    appointmentsService
      .getByServiceId(selectedServiceId)
      .then((items) => {
        if (!alive) return;
        setAppointments(items);
      })
      .catch(() => {
        if (!alive) return;
        setAppointments([]);
        setAppointmentsError('Nu am putut încărca programările.');
      })
      .finally(() => {
        if (!alive) return;
        setAppointmentsLoading(false);
      });

    occasionsService
      .getByServiceId(selectedServiceId)
      .then((items) => {
        if (!alive) return;
        const next: Record<number, EleganceOccasion> = {};
        for (const item of items) next[item.id] = item;
        setOccasionsById(next);
      })
      .catch(() => {
        if (!alive) return;
        setOccasionsById({});
      });

    return () => {
      alive = false;
    };
  }, [selectedServiceId]);

  const selectedCount = useMemo(() => {
    return selectedServiceId ? countsByServiceId[selectedServiceId] ?? 0 : 0;
  }, [countsByServiceId, selectedServiceId]);

  const selectedServiceName = useMemo(() => {
    if (!selectedServiceId) return '';
    return services.find((s) => s.id === selectedServiceId)?.name ?? '';
  }, [selectedServiceId, services]);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setEditDate('');
    setEditTime('');
    setEditOccasionId(null);
  }, []);

  const startEdit = useCallback(
    (a: EleganceAppointment) => {
      setDeletingId(null);
      setActionError(null);
      setEditingId(a.id);
      const dateKey =
        typeof a.dateAppointment === 'string' && a.dateAppointment.length >= 10 ? a.dateAppointment.slice(0, 10) : '';
      const timeKey = formatTime(a.dateAppointment) || '00:00';
      setEditDate(dateKey);
      setEditTime(timeKey);
      setEditOccasionId(a.occasionId ?? null);
    },
    [],
  );

  const startDelete = useCallback((id: number) => {
    setEditingId(null);
    setActionError(null);
    setDeletingId(id);
  }, []);

  const cancelDelete = useCallback(() => setDeletingId(null), []);

  const refreshService = useCallback(async (serviceId: number) => {
    const [items, total] = await Promise.all([
      appointmentsService.getByServiceId(serviceId),
      appointmentsService.countByServiceId(serviceId),
    ]);
    setAppointments(items);
    setCountsByServiceId((prev) => ({ ...prev, [serviceId]: total }));
  }, []);

  const closeSuccessNotify = useCallback(() => setSuccessNotifyVisible(false), []);
  const showSuccessNotify = useCallback((message: string) => {
    setSuccessNotifyMessage(message);
    setSuccessNotifyVisible(false);
    Promise.resolve().then(() => setSuccessNotifyVisible(true));
  }, []);

  const closeErrorNotify = useCallback(() => setErrorNotifyVisible(false), []);
  const showErrorNotify = useCallback((message: string) => {
    setErrorNotifyMessage(message);
    setErrorNotifyVisible(false);
    Promise.resolve().then(() => setErrorNotifyVisible(true));
  }, []);

  useEffect(() => {
    if (!actionError) return;
    showErrorNotify(actionError);
    setActionError(null);
  }, [actionError, showErrorNotify]);

  const saveEdit = useCallback(async () => {
    if (!selectedServiceId || !editingId) return;
    if (!editDate || !editTime || !editOccasionId) {
      setActionError('Completează data, ora și ocazia.');
      return;
    }

    setActionError(null);
    setActionLoadingId(editingId);
    try {
      const dateAppointment = `${editDate}T${editTime}:00`;
      await appointmentsService.update(selectedServiceId, editingId, {
        occasionId: editOccasionId,
        dateAppointment,
      });
      cancelEdit();
      await refreshService(selectedServiceId);
      showSuccessNotify('Programarea a fost actualizată.');
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Nu am putut salva modificările.');
    } finally {
      setActionLoadingId(null);
    }
  }, [cancelEdit, editDate, editOccasionId, editTime, editingId, refreshService, selectedServiceId, showSuccessNotify]);

  const confirmDelete = useCallback(
    async (id: number) => {
      if (!selectedServiceId) return;
      setActionError(null);
      setActionLoadingId(id);
      try {
        await appointmentsService.delete(selectedServiceId, id);
        cancelDelete();
        await refreshService(selectedServiceId);
        showSuccessNotify('Programarea a fost ștearsă.');
      } catch (e) {
        setActionError(e instanceof Error ? e.message : 'Nu am putut șterge programarea.');
      } finally {
        setActionLoadingId(null);
      }
    },
    [cancelDelete, refreshService, selectedServiceId, showSuccessNotify],
  );

  const onLogout = useCallback(() => {
    authStore.clearAccessToken();
    navigate('/dashboard/login', { replace: true });
  }, [navigate]);

  return {
    collapsed,
    setCollapsed,
    toggleCollapsed,
    onLogout,
    services,
    servicesLoading,
    servicesError,
    selectedServiceId,
    setSelectedServiceId,
    countsByServiceId,
    selectedCount,
    selectedServiceName,
    appointments,
    appointmentsLoading,
    appointmentsError,
    occasionsById,
    editingId,
    deletingId,
    editDate,
    editTime,
    editOccasionId,
    setEditDate,
    setEditTime,
    setEditOccasionId,
    startEdit,
    cancelEdit,
    startDelete,
    cancelDelete,
    saveEdit,
    confirmDelete,
    actionLoadingId,
    successNotifyVisible,
    successNotifyMessage,
    closeSuccessNotify,
    errorNotifyVisible,
    errorNotifyMessage,
    closeErrorNotify,
  };
};
