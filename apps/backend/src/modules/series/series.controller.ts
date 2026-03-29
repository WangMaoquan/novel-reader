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
import { CreateSeriesDto } from './dto/create-series.dto';
import { UpdateSeriesDto } from './dto/update-series.dto';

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

  @Post()
  async create(@Body() createSeriesDto: CreateSeriesDto) {
    const series = await this.seriesService.create(createSeriesDto);
    return {
      message: '创建丛书成功',
      data: series,
    };
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateSeriesDto: UpdateSeriesDto) {
    const series = await this.seriesService.update(id, updateSeriesDto);
    return {
      message: '更新丛书成功',
      data: series,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.seriesService.remove(id);
    return {
      message: '删除丛书成功',
      success: true,
    };
  }
}
