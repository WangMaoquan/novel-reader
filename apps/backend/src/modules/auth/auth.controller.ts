import { Controller, Post, Body, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() _loginDto: Record<string, unknown>) {
    return { message: '用户登录 - 待实现', accessToken: '' };
  }

  @Post('register')
  async register(@Body() _registerDto: Record<string, unknown>) {
    return { message: '用户注册 - 待实现', data: null };
  }

  @Get('profile')
  async getProfile() {
    return { message: '获取用户资料 - 待实现', data: null };
  }

  @Post('refresh')
  async refresh(@Body() _refreshDto: Record<string, unknown>) {
    return { message: '刷新Token - 待实现', accessToken: '' };
  }

  @Post('logout')
  async logout() {
    return { message: '退出登录 - 待实现', success: true };
  }
}
