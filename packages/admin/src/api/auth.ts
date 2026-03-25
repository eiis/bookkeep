import request from './request';
import type { UserInfo } from '../stores/auth';

export interface LoginResponse {
  access_token: string;
  user: UserInfo;
}

export const authApi = {
  login(email: string, password: string): Promise<LoginResponse> {
    return request.post('/auth/login', { email, password }) as Promise<LoginResponse>;
  },

  getProfile(): Promise<UserInfo> {
    return request.get('/auth/profile') as Promise<UserInfo>;
  },
};
