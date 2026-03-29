import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { SeriesService } from './series.service';

@Controller('series')
export class SeriesController {
  constructor(private readonly seriesService: SeriesService) {}

  @Get()
  async findAll(@Query('page') page?: number, @Query('limit') limit?: number) {
    return {
      message: '获取丛书列表 - 待实现',
      data: [],
      total: 0,
      page: page || 1,
      limit: limit || 10,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return {
      message: `获取丛书 ${id} 详情 - 待实现`,
      data: null,
    };
  }

  @Post()
  async create(@Body() _createSeriesDto: Record<string, unknown>) {
    return {
      message: '创建丛书 - 待实现',
      data: null,
    };
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() _updateSeriesDto: Record<string, unknown>,
  ) {
    return {
      message: `更新丛书 ${id} - 待实现`,
      data: null,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return {
      message: `删除丛书 ${id} - 待实现`,
      success: true,
    };
  }
}
