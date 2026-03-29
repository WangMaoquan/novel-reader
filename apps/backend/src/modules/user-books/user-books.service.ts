import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserBooks } from './user-books.entity';

@Injectable()
export class UserBooksService {
  constructor(
    @InjectRepository(UserBooks)
    private userBooksRepository: Repository<UserBooks>,
  ) {}

  async findAll(userId?: number): Promise<UserBooks[]> {
    const where = userId ? { userId } : {};
    return await this.userBooksRepository.find({
      where,
      relations: ['user', 'currentChapter'],
      order: { lastReadAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<UserBooks> {
    const userBook = await this.userBooksRepository.findOne({
      where: { id },
      relations: ['user', 'currentChapter'],
    });
    if (!userBook) {
      throw new NotFoundException(`用户藏书 ${id} 不存在`);
    }
    return userBook;
  }

  async findByUserAndBook(userId: number, bookId: number): Promise<UserBooks | null> {
    return await this.userBooksRepository.findOne({
      where: { userId, bookId },
    });
  }

  async add(data: { userId: number; bookId: number }): Promise<UserBooks> {
    const existing = await this.findByUserAndBook(data.userId, data.bookId);
    if (existing) {
      return existing;
    }

    const userBook = this.userBooksRepository.create(data);
    return await this.userBooksRepository.save(userBook);
  }

  async updateProgress(
    id: number,
    data: { currentChapterId?: number; readingProgress?: number },
  ): Promise<UserBooks> {
    const userBook = await this.findOne(id);
    if (data.currentChapterId !== undefined) {
      userBook.currentChapterId = data.currentChapterId;
    }
    if (data.readingProgress !== undefined) {
      userBook.readingProgress = data.readingProgress;
    }
    userBook.lastReadAt = new Date();
    return await this.userBooksRepository.save(userBook);
  }

  async remove(id: number): Promise<void> {
    const userBook = await this.findOne(id);
    await this.userBooksRepository.remove(userBook);
  }
}
