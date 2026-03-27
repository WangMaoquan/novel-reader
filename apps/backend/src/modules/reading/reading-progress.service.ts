import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReadingProgress } from './reading-progress.entity';
import { SaveReadingProgressDto } from './dto/save-reading-progress.dto';

@Injectable()
export class ReadingProgressService {
  constructor(
    @InjectRepository(ReadingProgress)
    private readonly readingProgressRepository: Repository<ReadingProgress>,
  ) {}

  async saveProgress(
    userId: string,
    saveReadingProgressDto: SaveReadingProgressDto,
  ): Promise<ReadingProgress> {
    // 查找是否已存在进度记录
    let progress = await this.readingProgressRepository.findOne({
      where: { userId, bookId: saveReadingProgressDto.bookId },
    });

    if (progress) {
      // 更新现有进度
      Object.assign(progress, saveReadingProgressDto);
      return await this.readingProgressRepository.save(progress);
    } else {
      // 创建新进度记录
      progress = this.readingProgressRepository.create({
        ...saveReadingProgressDto,
        userId,
      });
      return await this.readingProgressRepository.save(progress);
    }
  }

  async getProgress(userId: string, bookId: string): Promise<ReadingProgress | null> {
    const progress = await this.readingProgressRepository.findOne({
      where: { userId, bookId },
    });

    return progress || null;
  }

  async updateProgress(
    userId: string,
    bookId: string,
    updateData: Partial<SaveReadingProgressDto>,
  ): Promise<ReadingProgress | null> {
    const progress = await this.getProgress(userId, bookId);
    if (!progress) {
      return null;
    }

    Object.assign(progress, updateData);
    return await this.readingProgressRepository.save(progress);
  }

  async deleteProgress(userId: string, bookId: string): Promise<void> {
    const progress = await this.getProgress(userId, bookId);
    if (!progress) {
      return;
    }
    await this.readingProgressRepository.remove(progress);
  }
}
