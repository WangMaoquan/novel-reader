import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { Users } from '../users/users.entity';

type UserWithoutPassword = Omit<Users, 'passwordHash'>;

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  private removePasswordHash(user: Users): UserWithoutPassword {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async register(userData: {
    username: string;
    email: string;
    password: string;
  }): Promise<{ user: UserWithoutPassword; accessToken: string }> {
    const user = await this.usersService.create(userData);
    const accessToken = this.generateToken(user);
    return { user: this.removePasswordHash(user), accessToken };
  }

  async login(
    identifier: string,
    password: string,
  ): Promise<{ user: UserWithoutPassword; accessToken: string }> {
    const user = await this.validateUser(identifier, password);
    if (!user) {
      throw new UnauthorizedException('用户名/邮箱或密码错误');
    }

    const accessToken = this.generateToken(user);
    return { user: this.removePasswordHash(user), accessToken };
  }

  async validateUser(identifier: string, password: string): Promise<Users | null> {
    const user = await this.usersService.findByIdentifier(identifier);
    if (!user || !user.passwordHash) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  generateToken(user: Users): string {
    const payload = { sub: user.id, username: user.username, email: user.email };
    return this.jwtService.sign(payload);
  }

  async getProfile(userId: number): Promise<UserWithoutPassword | null> {
    return await this.usersService.findOne(userId);
  }
}
