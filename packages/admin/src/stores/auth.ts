import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { authApi } from '../api/auth';
import router from '../router';

export interface UserInfo {
  id: number;
  email: string;
  nickname: string;
  role: string;
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null);
  const user = ref<UserInfo | null>(null);

  const isAuthenticated = computed(() => !!token.value);

  function loadToken() {
    const savedToken = localStorage.getItem('admin_token');

    if (savedToken) {
      token.value = savedToken;
    }
  }

  async function login(email: string, password: string) {
    const data = await authApi.login(email, password);

    if (data.user.role !== 'admin') {
      throw new Error('Only admin accounts can sign in here.');
    }

    token.value = data.access_token;
    user.value = data.user;
    localStorage.setItem('admin_token', data.access_token);
  }

  async function fetchProfile() {
    try {
      const data = await authApi.getProfile();
      user.value = data;
    } catch {
      logout();
    }
  }

  function logout() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('admin_token');
    router.push('/login');
  }

  loadToken();

  return {
    token,
    user,
    isAuthenticated,
    loadToken,
    login,
    logout,
    fetchProfile,
  };
});
