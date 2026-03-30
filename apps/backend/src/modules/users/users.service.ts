import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Users } from './users.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
  ) {}

  async create(userData: { username: string; email: string; password: string }): Promise<Users> {
    const existingUser = await this.usersRepository.findOne({
      where: [{ username: userData.username }, { email: userData.email }],
    });

    if (existingUser) {
      if (existingUser.username === userData.username) {
        throw new ConflictException('用户名已存在');
      }
      throw new ConflictException('邮箱已被注册');
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = this.usersRepository.create({
      username: userData.username,
      email: userData.email,
      passwordHash: hashedPassword,
    });

    return await this.usersRepository.save(newUser);
  }

  async findOne(id: number): Promise<Omit<Users, 'passwordHash'> | null> {
    const user = await this.usersRepository.findOne({
      where: { id },
      select: ['id', 'username', 'email', 'avatar', 'createdAt', 'updatedAt'],
    });

    return user;
  }

  async findByUsername(username: string): Promise<Users | null> {
    return await this.usersRepository.findOne({ where: { username } });
  }

  async findByEmail(email: string): Promise<Users | null> {
    return await this.usersRepository.findOne({ where: { email } });
  }

  async findById(id: number): Promise<Users | null> {
    return await this.usersRepository.findOne({ where: { id } });
  }

  async findByIdentifier(identifier: string): Promise<Users | null> {
    return await this.usersRepository.findOne({
      where: [{ username: identifier }, { email: identifier }],
    });
  }
}
