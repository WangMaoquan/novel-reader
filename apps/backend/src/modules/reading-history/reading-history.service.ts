import { Injectable } from '@nestjs/common';
import { ReadingHistory } from './reading-history.entity';

@Injectable()
export class ReadingHistoryService {
  async findAll(userId?: number): Promise<ReadingHistory[]> {
    console.log(`查找阅读历史: userId=${userId}`);
    return [];
  }

  async findOne(id: number): Promise<ReadingHistory | null> {
    console.log(`查找阅读历史: ID=${id}`);
    return null;
  }

  async create(data: Partial<ReadingHistory>): Promise<ReadingHistory> {
    console.log('创建阅读历史:', data);
    return {} as ReadingHistory;
  }

  async remove(id: number): Promise<void> {
    console.log(`删除阅读历史: ID=${id}`);
  }
}
