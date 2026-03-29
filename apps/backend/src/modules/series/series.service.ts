import { Injectable } from '@nestjs/common';
import { Series } from './series.entity';

@Injectable()
export class SeriesService {
  async findAll(page: number = 1, limit: number = 10): Promise<{ data: Series[]; total: number }> {
    console.log(`查找丛书列表: 页码=${page}, 每页=${limit}`);
    return { data: [], total: 0 };
  }

  async findOne(id: number): Promise<Series | null> {
    console.log(`查找丛书: ID=${id}`);
    return null;
  }

  async create(seriesData: Partial<Series>): Promise<Series> {
    console.log('创建丛书:', seriesData);
    return {} as Series;
  }

  async update(id: number, seriesData: Partial<Series>): Promise<Series> {
    console.log(`更新丛书 ${id}:`, seriesData);
    return {} as Series;
  }

  async remove(id: number): Promise<void> {
    console.log(`删除丛书: ID=${id}`);
  }
}
