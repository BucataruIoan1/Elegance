const env = (import.meta as { env?: Record<string, string> }).env ?? {};
export const AXIOS_BASE_URL = (env?.DEV ? '' : env?.VITE_API_BASE_URL) ?? '';

export const axiosClient = {
  baseURL: AXIOS_BASE_URL,
};
