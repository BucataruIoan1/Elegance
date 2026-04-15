import React from 'react';
import { type EleganceContact } from '../../states/useDashboardMessages';

type MessageProps = {
  message: EleganceContact;
  expanded: boolean;
  onToggleExpanded: () => void;
  deleteConfirming: boolean;
  deleteLoading: boolean;
  onRequestDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
};

const Message: React.FC<MessageProps> = ({
  message,
  expanded,
  onToggleExpanded,
  deleteConfirming,
  deleteLoading,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}) => {
  const initial = (message.name || '?').trim().slice(0, 1).toUpperCase();
  const preview = buildPreview(message.subject, 78);
  const createdLabel = formatMessageDateTime(message.createdAt);

  return (
    <div
      className={
        message.isRead ? 'dashboard-message-card' : 'dashboard-message-card dashboard-message-card-unread'
      }
      role="button"
      tabIndex={0}
      onClick={onToggleExpanded}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggleExpanded();
        }
      }}
    >
      <div className="dashboard-message-row">
        <div className="dashboard-message-avatar" aria-hidden="true">
          {initial}
        </div>

        <div className="dashboard-message-main">
          <div className="dashboard-message-title">
            <span className="dashboard-message-name">{message.name}</span>
            {!message.isRead && <span className="dashboard-message-dot" aria-hidden="true" />}
          </div>
          <div className="dashboard-message-preview">{preview}</div>
        </div>

        <div className="dashboard-message-meta">
          <span className="dashboard-message-date">{createdLabel}</span>
          <button
            type="button"
            className="dashboard-message-expand"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpanded();
            }}
            aria-label={expanded ? 'Restrânge mesajul' : 'Extinde mesajul'}
          >
            {expanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="dashboard-message-expanded">
          {message.phone && (
            <div className="dashboard-message-details">
              <div className="dashboard-message-detail">
                <span className="dashboard-message-detail-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <span className="dashboard-message-detail-text">{message.phone}</span>
              </div>
            </div>
          )}

          <div className="dashboard-message-body">{message.subject}</div>

          <div className="dashboard-message-actions">
            {deleteConfirming ? (
              <div className="dashboard-message-confirm" role="group" aria-label="Confirmare ștergere mesaj">
                <span className="dashboard-message-confirm-text">Ștergi mesajul?</span>
                <button
                  type="button"
                  className="dashboard-message-confirm-yes"
                  disabled={deleteLoading}
                  onClick={(e) => {
                    e.stopPropagation();
                    onConfirmDelete();
                  }}
                >
                  Da, șterge
                </button>
                <button
                  type="button"
                  className="dashboard-message-confirm-no"
                  disabled={deleteLoading}
                  onClick={(e) => {
                    e.stopPropagation();
                    onCancelDelete();
                  }}
                >
                  Anulează
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="dashboard-message-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  onRequestDelete();
                }}
              >
                <span className="dashboard-message-delete-icon" aria-hidden="true">
                  <TrashIcon />
                </span>
                Șterge mesajul
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Message;

const buildPreview = (value: string, max: number) => {
  const text = (value ?? '').trim().replace(/\s+/g, ' ');
  if (!text) return '';
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(0, max - 1))}…`;
};

const formatMessageDateTime = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const date = new Intl.DateTimeFormat('ro-RO', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
  const time = new Intl.DateTimeFormat('ro-RO', { hour: '2-digit', minute: '2-digit' }).format(d);
  return `${date}, ${time}`;
};

const ChevronDownIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const ChevronUpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="m18 15-6-6-6 6" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.18 2 2 0 0 1 4 2h3.09a2 2 0 0 1 2 1.72c.12.81.3 1.6.54 2.37a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.71-1.09a2 2 0 0 1 2.11-.45c.77.24 1.56.42 2.37.54A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14H6L5 6" />
  </svg>
);
