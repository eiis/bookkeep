import { create } from 'zustand';
import { User, LoginRequest, RegisterRequest } from '../types/user';
import { authService } from '../services/auth.service';
import { storage } from '../utils/storage';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  loadToken: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (data) => {
    const result = await authService.login(data);
    await storage.setToken(result.access_token);
    await storage.setUser(result.user);
    set({
      user: result.user,
      token: result.access_token,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  register: async (data) => {
    const result = await authService.register(data);
    await storage.setToken(result.access_token);
    await storage.setUser(result.user);
    set({
      user: result.user,
      token: result.access_token,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  logout: async () => {
    await storage.clear();
    set({ user: null, token: null, isAuthenticated: false, isLoading: false });
  },

  loadToken: async () => {
    try {
      const token = await storage.getToken();
      if (!token) {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
        return;
      }

      const storedUser = await storage.getUser<User>();
      if (storedUser) {
        set({
          token,
          user: storedUser,
          isAuthenticated: true,
          isLoading: false,
        });
        return;
      }

      const user = await authService.getProfile();
      await storage.setUser(user);
      set({ token, user, isAuthenticated: true, isLoading: false });
    } catch (_e) {
      await storage.clear();
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  refreshProfile: async () => {
    const user = await authService.getProfile();
    await storage.setUser(user);
    set({ user, isAuthenticated: true });
  },
}));
