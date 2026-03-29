import { Injectable } from '@nestjs/common';
import { Highlights } from './highlights.entity';

@Injectable()
export class HighlightsService {
  async findAll(userId?: number): Promise<Highlights[]> {
    console.log(`查找高亮: userId=${userId}`);
    return [];
  }

  async findOne(id: number): Promise<Highlights | null> {
    console.log(`查找高亮: ID=${id}`);
    return null;
  }

  async create(data: Partial<Highlights>): Promise<Highlights> {
    console.log('创建高亮:', data);
    return {} as Highlights;
  }

  async remove(id: number): Promise<void> {
    console.log(`删除高亮: ID=${id}`);
  }
}
