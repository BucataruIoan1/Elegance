import { useMemo, useRef, useState } from 'react';
import { supabase } from '../supabaseClient/supabaseClient';

type UseContactResult = {
  name: string;
  setName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  message: string;
  setMessage: (value: string) => void;
  gdprAccepted: boolean;
  setGdprAccepted: (value: boolean) => void;
  isSent: boolean;
  closeSent: () => void;
  isSending: boolean;
  sendError: string | null;
  canSend: boolean;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
};

export const useContact = (): UseContactResult => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const sentTimerIdRef = useRef<number | null>(null);

  const closeSent = () => {
    setIsSent(false);
    if (sentTimerIdRef.current !== null) {
      window.clearTimeout(sentTimerIdRef.current);
      sentTimerIdRef.current = null;
    }
  };

  const phoneOk = useMemo(() => {
    const normalized = phone.trim();
    if (!normalized) return true;
    const digits = normalized.replace(/\D/g, '');
    return digits.length >= 7;
  }, [phone]);

  const canSend = Boolean(!isSending && name.trim() && phoneOk && message.trim() && gdprAccepted);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (!canSend) return;
    closeSent();
    setIsSending(true);
    setSendError(null);

    try {
      const { error } = await supabase
        .from('EleganceContact')
        .insert({
          Name: name.trim(),
          Subject: message.trim(),
          Phone: phone.trim() ? phone.trim() : null,
          CreatedAt: new Date().toISOString(),
          IsRead: false,
          IsGdprAccepted: gdprAccepted,
        });

      if (error) throw new Error(error.message);

      setIsSent(true);
      setName('');
      setPhone('');
      setMessage('');
      setGdprAccepted(false);
      sentTimerIdRef.current = window.setTimeout(() => {
        setIsSent(false);
        sentTimerIdRef.current = null;
      }, 3000);
    } catch {
      setSendError('Nu am putut trimite mesajul. Încearcă din nou.');
    } finally {
      setIsSending(false);
    }
  };

  return {
    name,
    setName,
    phone,
    setPhone,
    message,
    setMessage,
    gdprAccepted,
    setGdprAccepted,
    isSent,
    closeSent,
    isSending,
    sendError,
    canSend,
    onSubmit,
  };
};
