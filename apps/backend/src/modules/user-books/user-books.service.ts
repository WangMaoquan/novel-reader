import { Injectable } from '@nestjs/common';
import { UserBooks } from './user-books.entity';

@Injectable()
export class UserBooksService {
  async findAll(userId?: number): Promise<UserBooks[]> {
    console.log(`查找用户藏书: userId=${userId}`);
    return [];
  }

  async findOne(id: number): Promise<UserBooks | null> {
    console.log(`查找用户藏书: ID=${id}`);
    return null;
  }

  async add(data: Partial<UserBooks>): Promise<UserBooks> {
    console.log('添加用户藏书:', data);
    return {} as UserBooks;
  }

  async remove(id: number): Promise<void> {
    console.log(`移除用户藏书: ID=${id}`);
  }
}
