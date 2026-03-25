import api from './api';
import { LoginRequest, RegisterRequest, AuthResponse, User } from '../types/user';

export const authService = {
  login(data: LoginRequest): Promise<AuthResponse> {
    return api.post('/api/v1/auth/login', data) as any;
  },
  register(data: RegisterRequest): Promise<AuthResponse> {
    return api.post('/api/v1/auth/register', data) as any;
  },
  getProfile(): Promise<User> {
    return api.get('/api/v1/auth/profile') as any;
  },
};
