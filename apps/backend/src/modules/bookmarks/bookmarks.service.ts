import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bookmarks } from './bookmarks.entity';

@Injectable()
export class BookmarksService {
  constructor(
    @InjectRepository(Bookmarks)
    private bookmarksRepository: Repository<Bookmarks>,
  ) {}

  async findAll(userId?: number): Promise<Bookmarks[]> {
    const where = userId ? { userId } : {};
    return await this.bookmarksRepository.find({
      where,
      relations: ['user', 'chapter'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Bookmarks> {
    const bookmark = await this.bookmarksRepository.findOne({
      where: { id },
      relations: ['user', 'chapter'],
    });
    if (!bookmark) {
      throw new NotFoundException(`书签 ${id} 不存在`);
    }
    return bookmark;
  }

  async create(data: {
    userId: number;
    chapterId: number;
    position: number;
    note?: string;
  }): Promise<Bookmarks> {
    const bookmark = this.bookmarksRepository.create(data);
    return await this.bookmarksRepository.save(bookmark);
  }

  async update(id: number, data: { position?: number; note?: string }): Promise<Bookmarks> {
    const bookmark = await this.findOne(id);
    if (data.position !== undefined) {
      bookmark.position = data.position;
    }
    if (data.note !== undefined) {
      bookmark.note = data.note;
    }
    return await this.bookmarksRepository.save(bookmark);
  }

  async remove(id: number): Promise<void> {
    const bookmark = await this.findOne(id);
    await this.bookmarksRepository.remove(bookmark);
  }
}
