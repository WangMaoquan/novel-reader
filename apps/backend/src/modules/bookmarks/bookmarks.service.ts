import { Injectable } from '@nestjs/common';
import { Bookmarks } from './bookmarks.entity';

@Injectable()
export class BookmarksService {
  async findAll(userId?: number): Promise<Bookmarks[]> {
    console.log(`查找书签: userId=${userId}`);
    return [];
  }

  async findOne(id: number): Promise<Bookmarks | null> {
    console.log(`查找书签: ID=${id}`);
    return null;
  }

  async create(data: Partial<Bookmarks>): Promise<Bookmarks> {
    console.log('创建书签:', data);
    return {} as Bookmarks;
  }

  async remove(id: number): Promise<void> {
    console.log(`删除书签: ID=${id}`);
  }
}
