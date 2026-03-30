import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Series } from './series.entity';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Series)
    private seriesRepository: Repository<Series>,
  ) {}

  async findAll(page: number = 1, limit: number = 10): Promise<{ data: Series[]; total: number }> {
    const [data, total] = await this.seriesRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { data, total };
  }

  async findOne(id: number): Promise<Series> {
    const series = await this.seriesRepository.findOne({ where: { id } });
    if (!series) {
      throw new NotFoundException(`丛书 ${id} 不存在`);
    }
    return series;
  }

  async findByTitle(title: string): Promise<Series | null> {
    return await this.seriesRepository.findOne({ where: { title } });
  }

  async create(seriesData: { title: string; description?: string }): Promise<Series> {
    const series = this.seriesRepository.create(seriesData);
    return await this.seriesRepository.save(series);
  }

  async update(id: number, seriesData: Partial<Series>): Promise<Series> {
    const series = await this.findOne(id);
    Object.assign(series, seriesData);
    return await this.seriesRepository.save(series);
  }

  async remove(id: number): Promise<void> {
    const series = await this.findOne(id);
    await this.seriesRepository.remove(series);
  }
}
