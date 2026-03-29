import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Highlights } from './highlights.entity';

@Injectable()
export class HighlightsService {
  constructor(
    @InjectRepository(Highlights)
    private highlightsRepository: Repository<Highlights>,
  ) {}

  async findAll(userId?: number): Promise<Highlights[]> {
    const where = userId ? { userId } : {};
    return await this.highlightsRepository.find({
      where,
      relations: ['user', 'chapter'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Highlights> {
    const highlight = await this.highlightsRepository.findOne({
      where: { id },
      relations: ['user', 'chapter'],
    });
    if (!highlight) {
      throw new NotFoundException(`高亮 ${id} 不存在`);
    }
    return highlight;
  }

  async create(data: {
    userId: number;
    chapterId: number;
    startPosition: number;
    endPosition: number;
    highlightColor?: string;
    note?: string;
  }): Promise<Highlights> {
    const highlight = this.highlightsRepository.create(data);
    return await this.highlightsRepository.save(highlight);
  }

  async update(
    id: number,
    data: { startPosition?: number; endPosition?: number; highlightColor?: string; note?: string },
  ): Promise<Highlights> {
    const highlight = await this.findOne(id);
    if (data.startPosition !== undefined) {
      highlight.startPosition = data.startPosition;
    }
    if (data.endPosition !== undefined) {
      highlight.endPosition = data.endPosition;
    }
    if (data.highlightColor !== undefined) {
      highlight.highlightColor = data.highlightColor;
    }
    if (data.note !== undefined) {
      highlight.note = data.note;
    }
    return await this.highlightsRepository.save(highlight);
  }

  async remove(id: number): Promise<void> {
    const highlight = await this.findOne(id);
    await this.highlightsRepository.remove(highlight);
  }
}
