import api from './api';

export interface LoginParams {
  email: string;
  password: string;
}

export interface RegisterParams {
  email: string;
  password: string;
  nickname: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    nickname?: string;
    avatar?: string;
    settings?: Record<string, unknown>;
    createdAt: string;
  };
}

export const authService = {
  // 用户登录
  async login(params: LoginParams): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', {
      email: params.email,
      password: params.password,
    });
    return response.data;
  },

  // 用户注册
  async register(params: RegisterParams): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', {
      email: params.email,
      password: params.password,
      nickname: params.nickname,
    });
    return response.data;
  },

  // 保存 token
  setToken(token: string): void {
    localStorage.setItem('token', token);
  },

  // 获取 token
  getToken(): string | null {
    return localStorage.getItem('token');
  },

  // 清除 token
  removeToken(): void {
    localStorage.removeItem('token');
  },

  // 检查是否已登录
  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
