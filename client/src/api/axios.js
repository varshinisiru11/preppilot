import axios from 'axios';

export const TOKEN_KEY = 'preppilot_token';
export const USER_KEY = 'preppilot_user';
export const EMAIL_KEY = 'preppilot_last_email';

// "Remember me" keeps the session token in localStorage; otherwise it lives only until the tab closes.
// Only the token and the last email are stored. The password is never saved by the app.
export const getToken = () => localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
export const getSavedEmail = () => localStorage.getItem(EMAIL_KEY) || '';
export const forgetEmail = () => localStorage.removeItem(EMAIL_KEY);
export const clearSession = () => {
  [localStorage, sessionStorage].forEach((s) => {
    s.removeItem(TOKEN_KEY);
    s.removeItem(USER_KEY);
  });
};
export const storeUser = (user) => {
  const s = localStorage.getItem(TOKEN_KEY) ? localStorage : sessionStorage;
  s.setItem(USER_KEY, JSON.stringify(user));
};
export const saveSession = (user, token, remember) => {
  clearSession();
  (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  storeUser(user);
  if (remember) localStorage.setItem(EMAIL_KEY, user.email);
  else forgetEmail();
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const authAttempt = url.includes('/auth/login') || url.includes('/auth/register');
    if (error.response?.status === 401 && !authAttempt) {
      clearSession();
      if (!window.location.pathname.startsWith('/login')) {
        window.location.assign('/login');
      }
    }
    return Promise.reject(error);
  }
);

export function getErrorMessage(error) {
  return error?.response?.data?.message || 'Something went wrong. Please try again.';
}

export default api;
