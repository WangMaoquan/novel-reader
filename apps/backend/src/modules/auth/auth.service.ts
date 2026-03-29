import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  async login(username: string, _password: string): Promise<{ accessToken: string }> {
    console.log(`用户登录: ${username}`);
    return { accessToken: '' };
  }

  async register(_userData: Record<string, unknown>): Promise<Record<string, unknown> | null> {
    console.log('用户注册');
    return null;
  }

  async validateUser(username: string, _password: string): Promise<Record<string, unknown> | null> {
    console.log(`验证用户: ${username}`);
    return null;
  }

  async generateToken(_user: Record<string, unknown>): Promise<string> {
    console.log('生成Token');
    return '';
  }

  async refreshToken(_token: string): Promise<{ accessToken: string }> {
    console.log('刷新Token');
    return { accessToken: '' };
  }
}
