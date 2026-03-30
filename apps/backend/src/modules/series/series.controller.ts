import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { SeriesService } from './series.service';

@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  @Get()
  async findAll(@Query('page') page?: number, @Query('limit') limit?: number) {
    const result = await this.seriesService.findAll(page, limit);
    return {
      message: '获取丛书列表成功',
      data: result.data,
      total: result.total,
      page: page || 1,
      limit: limit || 10,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const series = await this.seriesService.findOne(id);
    return {
      message: '获取丛书详情成功',
      data: series,
    };
  }
}
