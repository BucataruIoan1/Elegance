import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '../supabaseClient/supabaseClient';

export type EleganceContact = {
  id: number;
  name: string;
  phone: string | null;
  subject: string;
  createdAt: string;
  isRead: boolean;
};

const selectFields = 'id:Id, name:Name, phone:Phone, subject:Subject, createdAt:CreatedAt, isRead:IsRead';

type UseDashboardMessagesResult = {
  messages: readonly EleganceContact[];
  expandedId: number | null;
  totalCount: number;
  unreadCount: number;
  loading: boolean;
  error: string | null;
  toggleExpanded: (id: number) => void;
  markAsRead: (id: number) => void;
  deleteMessage: (id: number) => Promise<void>;
  refresh: () => Promise<void>;
};

export const useDashboardMessages = (): UseDashboardMessagesResult => {
  const [messages, setMessages] = useState<readonly EleganceContact[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from('EleganceContact')
        .select(selectFields)
        .order('CreatedAt', { ascending: false });
      if (error) throw new Error(error.message);
      const items = (data ?? []) as EleganceContact[];
      setMessages(items);
      setExpandedId((prev) => (prev && items.some((m) => m.id === prev) ? prev : null));
    } catch (e) {
      setMessages([]);
      setExpandedId(null);
      setError(e instanceof Error ? e.message : 'Nu am putut încărca mesajele.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const totalCount = messages.length;
  const unreadCount = useMemo(() => messages.reduce((acc, m) => acc + (m.isRead ? 0 : 1), 0), [messages]);

  const markAsRead = useCallback(
    (id: number) => {
      const current = messages.find((m) => m.id === id);
      if (!current || current.isRead) return;

      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, isRead: true } : m)));

      supabase
        .from('EleganceContact')
        .update({ IsRead: true })
        .eq('Id', id)
        .then(({ error }) => {
          if (error) setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, isRead: false } : m)));
        });
    },
    [messages],
  );

  const toggleExpanded = useCallback(
    (id: number) => {
      markAsRead(id);
      setExpandedId((prev) => (prev === id ? null : id));
    },
    [markAsRead],
  );

  const deleteMessage = useCallback(async (id: number) => {
    const { error } = await supabase
      .from('EleganceContact')
      .delete()
      .eq('Id', id);
    if (error) throw new Error(error.message);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    setExpandedId((prev) => (prev === id ? null : prev));
  }, []);

  return {
    messages,
    expandedId,
    totalCount,
    unreadCount,
    loading,
    error,
    toggleExpanded,
    markAsRead,
    deleteMessage,
    refresh,
  };
};
