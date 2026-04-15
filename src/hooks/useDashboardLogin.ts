import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authStore, userService } from '../services/userService';

type UseDashboardLoginResult = {
  username: string;
  setUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  submitting: boolean;
  authError: string | null;
  canSubmit: boolean;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
};

export const useDashboardLogin = (): UseDashboardLoginResult => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const canSubmit = useMemo(() => Boolean(!submitting && username.trim() && password), [password, submitting, username]);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      e.preventDefault();
      if (!canSubmit) return;

      setSubmitting(true);
      setAuthError(null);

      try {
        const result = await userService.login(username.trim(), password);
        if (!result) {
          setAuthError('Email sau parolă incorectă.');
          return;
        }

        authStore.setAccessToken(result.accessToken, result.expiresIn);
        navigate('/dashboard', { replace: true });
      } catch (e) {
        const message = e instanceof Error ? e.message : '';
        setAuthError(message || 'Email sau parolă incorectă.');
      } finally {
        setSubmitting(false);
      }
    },
    [canSubmit, navigate, password, username],
  );

  return { username, setUsername, password, setPassword, submitting, authError, canSubmit, onSubmit };
};
