import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, ReaderSettings } from '../types';

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(localStorage.getItem('token'));
  const user = ref<User | null>(null);

  const isLoggedIn = computed(() => !!token.value);

  const defaultSettings: ReaderSettings = {
    fontSize: 18,
    lineHeight: 1.8,
    margin: 20,
    theme: 'light',
    fontFamily: 'serif',
  };

  const settings = computed(() => user.value?.settings || defaultSettings);

  function setToken(newToken: string) {
    token.value = newToken;
    localStorage.setItem('token', newToken);
  }

  function setUser(newUser: User) {
    user.value = newUser;
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
  }

  return {
    token,
    user,
    isLoggedIn,
    settings,
    setToken,
    setUser,
    logout,
  };
});
