import { STORAGE_KEYS } from './constants';

export const storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  getSessions() {
    return this.get(STORAGE_KEYS.CHAT_SESSIONS) || [];
  },

  saveSessions(sessions) {
    this.set(STORAGE_KEYS.CHAT_SESSIONS, sessions);
  },

  getActiveSessionId() {
    return this.get(STORAGE_KEYS.ACTIVE_SESSION);
  },

  setActiveSessionId(id) {
    this.set(STORAGE_KEYS.ACTIVE_SESSION, id);
  },

  getTheme() {
    return this.get(STORAGE_KEYS.THEME);
  },

  setTheme(theme) {
    this.set(STORAGE_KEYS.THEME, theme);
  },

  getLanguage() {
    return this.get(STORAGE_KEYS.LANGUAGE);
  },

  setLanguage(language) {
    this.set(STORAGE_KEYS.LANGUAGE, language);
  },
};
