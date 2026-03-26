import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(
    email: string,
    password: string,
    nickname: string,
  ): Promise<{ token: string; user: Omit<User, 'password'> }> {
    const existingUser = await this.userRepository.findOne({
      where: { email },
    });
    if (existingUser) {
      throw new UnauthorizedException('该邮箱已被注册');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      nickname: nickname || email.split('@')[0],
    });
    await this.userRepository.save(user);

    const token = this.jwtService.sign({ userId: user.id, email: user.email });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = user;
    return { token, user: result };
  }

  async validateUser(email: string, password: string): Promise<Omit<User, 'password'> | null> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = user;
    return result;
  }

  async login(
    user: Partial<{ id: string; email: string }>,
  ): Promise<{ token: string; user: Omit<User, 'password'> }> {
    const dbUser = await this.userRepository.findOne({ where: { id: user.id } });
    if (!dbUser) {
      throw new UnauthorizedException('用户不存在');
    }
    const token = this.jwtService.sign({ userId: dbUser.id, email: dbUser.email });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = dbUser;
    return { token, user: result };
  }
}
