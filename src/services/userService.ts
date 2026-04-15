import { supabase } from '../supabaseClient/supabaseClient';

export type EleganceUser = {
  id: number;
  username: string;
};

export type EleganceLoginResponse = {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  user: EleganceUser;
};

const ACCESS_TOKEN_STORAGE_KEY = 'eleganceAccessToken';
const ACCESS_TOKEN_EXPIRES_AT_STORAGE_KEY = 'eleganceAccessTokenExpiresAt';

export const authStore = {
  getAccessToken: (): string | null => {
    const token = localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
    if (!token) return null;

    const expiresAtRaw = localStorage.getItem(ACCESS_TOKEN_EXPIRES_AT_STORAGE_KEY);
    const expiresAt = expiresAtRaw ? Number(expiresAtRaw) : NaN;
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
      localStorage.removeItem(ACCESS_TOKEN_EXPIRES_AT_STORAGE_KEY);
      return null;
    }

    return token;
  },
  setAccessToken: (token: string, expiresInSeconds: number) => {
    const expiresAt = Date.now() + Math.max(0, expiresInSeconds) * 1000;
    localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
    localStorage.setItem(ACCESS_TOKEN_EXPIRES_AT_STORAGE_KEY, String(expiresAt));
  },
  clearAccessToken: () => {
    localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
    localStorage.removeItem(ACCESS_TOKEN_EXPIRES_AT_STORAGE_KEY);
  },
  buildAuthHeaders: (): Record<string, string> => {
    const token = authStore.getAccessToken();
    return {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  },
};

type AuthenticateUserRow = {
  access_token: string;
  expires_in: number;
  user_id: number;
  username: string;
};

const AUTH_ERROR_MESSAGES = ['Utilizator inexistent', 'Parolă incorectă'];

export const userService = {
  login: async (username: string, password: string): Promise<EleganceLoginResponse | null> => {
    const { data, error } = await supabase.rpc('authenticate_user', {
      p_username: username,
      p_password: password,
    });

    if (error) {
      if (AUTH_ERROR_MESSAGES.some((msg) => error.message.includes(msg))) return null;
      throw new Error(error.message);
    }

    const rows = data as AuthenticateUserRow[] | null;
    const row = rows?.[0];
    if (!row) return null;

    return {
      accessToken: row.access_token,
      tokenType: 'Bearer',
      expiresIn: row.expires_in,
      user: {
        id: row.user_id,
        username: row.username,
      },
    };
  },
};
