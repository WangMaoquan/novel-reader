import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bookmark } from './bookmark.entity';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';

@Injectable()
export class BookmarkService {
  constructor(
    @InjectRepository(Bookmark)
    private readonly bookmarkRepository: Repository<Bookmark>,
  ) {}

  async createBookmark(userId: string, createBookmarkDto: CreateBookmarkDto): Promise<Bookmark> {
    const bookmark = this.bookmarkRepository.create({
      ...createBookmarkDto,
      userId,
    });
    return await this.bookmarkRepository.save(bookmark);
  }

  async getBookmarksByBook(userId: string, bookId: string): Promise<Bookmark[]> {
    return await this.bookmarkRepository.find({
      where: { userId, bookId },
      order: { createdAt: 'DESC' },
    });
  }

  async getBookmark(id: string, userId: string): Promise<Bookmark> {
    const bookmark = await this.bookmarkRepository.findOne({
      where: { id, userId },
    });

    if (!bookmark) {
      throw new NotFoundException('未找到该书签');
    }

    return bookmark;
  }

  async deleteBookmark(id: string, userId: string): Promise<void> {
    const bookmark = await this.getBookmark(id, userId);
    await this.bookmarkRepository.remove(bookmark);
  }
}
