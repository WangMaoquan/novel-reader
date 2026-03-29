import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReadingHistory } from './reading-history.entity';

@Injectable()
export class ReadingHistoryService {
  constructor(
    @InjectRepository(ReadingHistory)
    private readingHistoryRepository: Repository<ReadingHistory>,
  ) {}

  async findAll(userId?: number): Promise<ReadingHistory[]> {
    const where = userId ? { userId } : {};
    return await this.readingHistoryRepository.find({
      where,
      relations: ['user', 'chapter'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<ReadingHistory> {
    const history = await this.readingHistoryRepository.findOne({
      where: { id },
      relations: ['user', 'chapter'],
    });
    if (!history) {
      throw new NotFoundException(`阅读历史 ${id} 不存在`);
    }
    return history;
  }

  async create(data: {
    userId: number;
    chapterId: number;
    position?: number;
  }): Promise<ReadingHistory> {
    const history = this.readingHistoryRepository.create(data);
    return await this.readingHistoryRepository.save(history);
  }

  async updatePosition(id: number, position: number): Promise<ReadingHistory> {
    const history = await this.findOne(id);
    history.position = position;
    return await this.readingHistoryRepository.save(history);
  }

  async remove(id: number): Promise<void> {
    const history = await this.findOne(id);
    await this.readingHistoryRepository.remove(history);
  }

  async removeByUser(userId: number): Promise<void> {
    await this.readingHistoryRepository.delete({ userId });
  }
}
