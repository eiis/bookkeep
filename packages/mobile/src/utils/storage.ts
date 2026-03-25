import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  TOKEN: 'auth_token',
  USER: 'auth_user',
};

export const storage = {
  async getToken(): Promise<string | null> {
    return AsyncStorage.getItem(KEYS.TOKEN);
  },
  async setToken(token: string): Promise<void> {
    await AsyncStorage.setItem(KEYS.TOKEN, token);
  },
  async removeToken(): Promise<void> {
    await AsyncStorage.removeItem(KEYS.TOKEN);
  },
  async getUser<T = unknown>(): Promise<T | null> {
    const data = await AsyncStorage.getItem(KEYS.USER);
    return data ? (JSON.parse(data) as T) : null;
  },
  async setUser(user: unknown): Promise<void> {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  },
  async removeUser(): Promise<void> {
    await AsyncStorage.removeItem(KEYS.USER);
  },
  async clear(): Promise<void> {
    await Promise.all([
      AsyncStorage.removeItem(KEYS.TOKEN),
      AsyncStorage.removeItem(KEYS.USER),
    ]);
  },
};
