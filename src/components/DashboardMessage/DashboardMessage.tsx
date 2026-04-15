import React from 'react';
import Message from '../Message/Message';
import './DashboardMessage.css';
import SuccessNotify from '../shared/SuccessNotify/SuccessNotify';
import ErrorNotify from '../shared/ErrorNotify/ErrorNotify';
import { useDashboardMessage } from '../../hooks/useDashboardMessage';

const DashboardMessage: React.FC = () => {
  const {
    messages,
    expandedId,
    totalCount,
    unreadCount,
    loading,
    error,
    toggleExpanded,
    confirmDeleteId,
    deleteLoadingId,
    requestDelete,
    cancelDelete,
    confirmDelete,
    successNotifyMessage,
    successNotifyVisible,
    closeSuccessNotify,
    errorNotifyMessage,
    errorNotifyVisible,
    closeErrorNotify,
  } = useDashboardMessage();

  return (
    <div className="dashboard-message-page">
      <SuccessNotify
        message={successNotifyMessage}
        visible={successNotifyVisible}
        onClose={closeSuccessNotify}
        duration={2500}
      />
      <ErrorNotify message={errorNotifyMessage} visible={errorNotifyVisible} onClose={closeErrorNotify} duration={3200} />

      <h1 className="dashboard-h1">Mesaje</h1>
      <div className="dashboard-subtitle">
        {totalCount} mesaje • {unreadCount} necitite
      </div>

      {error && <div className="dashboard-help">{error}</div>}

      <div className="dashboard-message-list" aria-label="Mesaje">
        {loading ? (
          <div className="dashboard-help">Se încarcă mesajele...</div>
        ) : messages.length === 0 ? (
          <div className="dashboard-help">Nu există mesaje.</div>
        ) : (
          messages.map((m) => (
            <Message
              key={m.id}
              message={m}
              expanded={expandedId === m.id}
              onToggleExpanded={() => toggleExpanded(m.id)}
              deleteConfirming={confirmDeleteId === m.id}
              deleteLoading={deleteLoadingId === m.id}
              onRequestDelete={() => requestDelete(m.id)}
              onCancelDelete={cancelDelete}
              onConfirmDelete={() => confirmDelete(m.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default DashboardMessage;
