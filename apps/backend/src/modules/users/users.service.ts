import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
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

  async findAll(
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: Omit<Users, 'passwordHash'>[]; total: number }> {
    const [users, total] = await this.usersRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
      select: ['id', 'username', 'email', 'avatar', 'createdAt', 'updatedAt'],
    });

    return { data: users, total };
  }

  async findOne(id: number): Promise<Omit<Users, 'passwordHash'> | null> {
    const user = await this.usersRepository.findOne({
      where: { id },
      select: ['id', 'username', 'email', 'avatar', 'createdAt', 'updatedAt'],
    });

    return user;
  }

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

  async update(id: number, userData: Partial<Users>): Promise<Users> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`用户 ${id} 不存在`);
    }

    if (userData.username && userData.username !== user.username) {
      const existingUser = await this.usersRepository.findOne({
        where: { username: userData.username },
      });
      if (existingUser) {
        throw new ConflictException('用户名已存在');
      }
    }

    Object.assign(user, userData);
    return await this.usersRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`用户 ${id} 不存在`);
    }

    await this.usersRepository.remove(user);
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
