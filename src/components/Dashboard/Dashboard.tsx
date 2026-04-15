import React from 'react';
import { Route, Routes } from 'react-router-dom';
import DashboardSidebar from '../DashboardSidebar/DashboardSidebar';
import TimePicker24 from '../TimePicker/TimePicker';
import DashboardMessage from '../DashboardMessage/DashboardMessage';
import { useDashboard } from '../../hooks/useDashboard';
import PanelIcon from '../shared/PanelIcon/PanelIcon';
import EditIcon from '../shared/EditIcon/EditIcon';
import TrashIcon from '../shared/TrashIcon/TrashIcon';
import CheckIcon from '../shared/CheckIcon/CheckIcon';
import CloseIcon from '../shared/CloseIcon/CloseIcon';
import SuccessNotify from '../shared/SuccessNotify/SuccessNotify';
import ErrorNotify from '../shared/ErrorNotify/ErrorNotify';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const {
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
  } = useDashboard();

  const [isMobile, setIsMobile] = React.useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(max-width: 720px)').matches;
  });

  React.useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(max-width: 720px)');
    const onChange = () => setIsMobile(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  React.useEffect(() => {
    if (!isMobile) return;
    setCollapsed(true);
  }, [isMobile, setCollapsed]);

  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isMobile && !collapsed) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return;
  }, [collapsed, isMobile]);

  const onSidebarNavigate = React.useCallback(() => {
    if (!isMobile) return;
    setCollapsed(true);
  }, [isMobile, setCollapsed]);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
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

  const programariView = (
    <>
      <h1 className="dashboard-h1">Programări</h1>
      <div className="dashboard-subtitle">{selectedCount} programări înregistrate</div>

      {servicesError && <div className="dashboard-help">{servicesError}</div>}

      <div className="dashboard-service-tabs" aria-label="Servicii">
        {servicesLoading ? (
          <div className="dashboard-help">Se încarcă serviciile...</div>
        ) : (
          services.map((s) => (
            <button
              key={s.id}
              type="button"
              className={selectedServiceId === s.id ? 'dashboard-tab dashboard-tab-active' : 'dashboard-tab'}
              onClick={() => setSelectedServiceId(s.id)}
            >
              {s.name} ({countsByServiceId[s.id] ?? 0})
            </button>
          ))
        )}
      </div>

      <div className="dashboard-cards">
        {appointmentsError && <div className="dashboard-help">{appointmentsError}</div>}
        {appointmentsLoading && <div className="dashboard-help">Se încarcă programările...</div>}
        {!appointmentsLoading && !appointmentsError && appointments.length === 0 && (
          <div className="dashboard-help">Nu există programări pentru {selectedServiceName}.</div>
        )}

        {appointments.map((a) => {
          const isEditing = editingId === a.id;
          const isDeleting = deletingId === a.id;
          const fullName = `${a.firstName} ${a.lastName}`.trim();
          const occasionName = occasionsById[a.occasionId]?.name ?? `Ocazie #${a.occasionId}`;
          const dateLabel = formatDate(a.dateAppointment);
          const timeLabel = formatTime(a.dateAppointment);

          return (
            <div key={a.id} className="dashboard-card">
              {isEditing ? (
                <div className="dashboard-card-edit">
                  <div className="dashboard-card-left">
                    <div className="dashboard-card-title">{fullName}</div>
                    <div className="dashboard-edit-grid">
                      <label className="dashboard-edit-field">
                        <span className="dashboard-edit-label">Data</span>
                        <input
                          className="dashboard-edit-input"
                          type="date"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                        />
                      </label>

                      <label className="dashboard-edit-field">
                        <span className="dashboard-edit-label">Ora</span>
                        <TimePicker24 value={editTime} onChange={setEditTime} />
                      </label>

                      <label className="dashboard-edit-field">
                        <span className="dashboard-edit-label">Ocazie</span>
                        <select
                          className="dashboard-edit-input"
                          value={editOccasionId ?? ''}
                          onChange={(e) => setEditOccasionId(e.target.value ? Number(e.target.value) : null)}
                        >
                          {Object.values(occasionsById).map((o) => (
                            <option key={o.id} value={o.id}>
                              {o.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="dashboard-card-actions dashboard-card-actions-edit">
                    <button
                      type="button"
                      className="dashboard-action dashboard-action-primary"
                      onClick={saveEdit}
                      disabled={actionLoadingId === a.id}
                    >
                      <CheckIcon />
                    </button>
                    <button
                      type="button"
                      className="dashboard-action"
                      onClick={cancelEdit}
                      disabled={actionLoadingId === a.id}
                    >
                      <CloseIcon />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="dashboard-card-row">
                  <div className="dashboard-card-left">
                    <div className="dashboard-card-title">{fullName}</div>
                    <div className="dashboard-card-sub">{occasionName}</div>
                    <div className="dashboard-card-sub">{a.phone ?? ''}</div>
                  </div>

                  <div className="dashboard-card-right">
                    <div className="dashboard-card-date">{dateLabel}</div>
                    <div className="dashboard-card-time">{timeLabel}</div>
                  </div>

                  {isDeleting ? (
                    <div className="dashboard-card-actions dashboard-card-actions-wide">
                      <button
                        type="button"
                        className="dashboard-confirm"
                        onClick={() => confirmDelete(a.id)}
                        disabled={actionLoadingId === a.id}
                      >
                        Confirmă
                      </button>
                      <button
                        type="button"
                        className="dashboard-cancel"
                        onClick={cancelDelete}
                        disabled={actionLoadingId === a.id}
                      >
                        Nu
                      </button>
                    </div>
                  ) : (
                    <div className="dashboard-card-actions">
                      <button
                        type="button"
                        className="dashboard-action"
                        onClick={() => startEdit(a)}
                        aria-label="Editează"
                        disabled={actionLoadingId === a.id}
                      >
                        <EditIcon />
                      </button>
                      <button
                        type="button"
                        className="dashboard-action"
                        onClick={() => startDelete(a.id)}
                        aria-label="Șterge"
                        disabled={actionLoadingId === a.id}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );

  return (
    <div className={collapsed ? 'dashboard-shell dashboard-shell-collapsed' : 'dashboard-shell'}>
      <DashboardSidebar
        collapsed={collapsed}
        onLogout={onLogout}
        onNavigate={onSidebarNavigate}
        mobileOpen={isMobile && !collapsed}
        onClose={() => setCollapsed(true)}
      />
      {isMobile && !collapsed && (
        <button
          type="button"
          className="dashboard-overlay"
          aria-label="Închide meniul"
          onClick={() => setCollapsed(true)}
        />
      )}
      <SuccessNotify
        message={successNotifyMessage}
        visible={successNotifyVisible}
        onClose={closeSuccessNotify}
        duration={2500}
      />
      <ErrorNotify message={errorNotifyMessage} visible={errorNotifyVisible} onClose={closeErrorNotify} duration={3200} />

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            type="button"
            className="dashboard-topbar-toggle"
            onClick={toggleCollapsed}
            aria-label={collapsed ? 'Extinde sidebar' : 'Restrânge sidebar'}
          >
            <PanelIcon />
          </button>
          <span className="dashboard-topbar-title">Dashboard</span>
        </header>

        <div className="dashboard-content">
          <Routes>
            <Route index element={programariView} />
            <Route path="mesaje" element={<DashboardMessage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
