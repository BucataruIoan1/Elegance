import React from 'react';
import { useDashboardMessages } from '../states/useDashboardMessages';

type UseDashboardMessageResult = {
  messages: ReturnType<typeof useDashboardMessages>['messages'];
  expandedId: ReturnType<typeof useDashboardMessages>['expandedId'];
  totalCount: ReturnType<typeof useDashboardMessages>['totalCount'];
  unreadCount: ReturnType<typeof useDashboardMessages>['unreadCount'];
  loading: ReturnType<typeof useDashboardMessages>['loading'];
  error: ReturnType<typeof useDashboardMessages>['error'];
  toggleExpanded: ReturnType<typeof useDashboardMessages>['toggleExpanded'];
  confirmDeleteId: number | null;
  deleteLoadingId: number | null;
  requestDelete: (id: number) => void;
  cancelDelete: () => void;
  confirmDelete: (id: number) => Promise<void>;
  successNotifyVisible: boolean;
  successNotifyMessage: string;
  closeSuccessNotify: () => void;
  errorNotifyVisible: boolean;
  errorNotifyMessage: string;
  closeErrorNotify: () => void;
};

export const useDashboardMessage = (): UseDashboardMessageResult => {
  const { messages, expandedId, totalCount, unreadCount, loading, error, toggleExpanded, deleteMessage } =
    useDashboardMessages();

  const [confirmDeleteId, setConfirmDeleteId] = React.useState<number | null>(null);
  const [deleteLoadingId, setDeleteLoadingId] = React.useState<number | null>(null);

  const [successNotifyVisible, setSuccessNotifyVisible] = React.useState(false);
  const [successNotifyMessage, setSuccessNotifyMessage] = React.useState('');
  const [errorNotifyVisible, setErrorNotifyVisible] = React.useState(false);
  const [errorNotifyMessage, setErrorNotifyMessage] = React.useState('');

  const closeSuccessNotify = React.useCallback(() => setSuccessNotifyVisible(false), []);
  const showSuccessNotify = React.useCallback((message: string) => {
    setSuccessNotifyMessage(message);
    setSuccessNotifyVisible(false);
    Promise.resolve().then(() => setSuccessNotifyVisible(true));
  }, []);

  const closeErrorNotify = React.useCallback(() => setErrorNotifyVisible(false), []);
  const showErrorNotify = React.useCallback((message: string) => {
    setErrorNotifyMessage(message);
    setErrorNotifyVisible(false);
    Promise.resolve().then(() => setErrorNotifyVisible(true));
  }, []);

  const requestDelete = React.useCallback((id: number) => {
    setConfirmDeleteId(id);
  }, []);

  const cancelDelete = React.useCallback(() => {
    setConfirmDeleteId(null);
  }, []);

  const confirmDelete = React.useCallback(
    async (id: number) => {
      setDeleteLoadingId(id);
      try {
        await deleteMessage(id);
        setConfirmDeleteId(null);
        showSuccessNotify('Mesajul a fost sters cu success.');
      } catch (e) {
        showErrorNotify(e instanceof Error ? e.message : 'Nu am putut șterge mesajul.');
      } finally {
        setDeleteLoadingId(null);
      }
    },
    [deleteMessage, showErrorNotify, showSuccessNotify],
  );

  return {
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
    successNotifyVisible,
    successNotifyMessage,
    closeSuccessNotify,
    errorNotifyVisible,
    errorNotifyMessage,
    closeErrorNotify,
  };
};

