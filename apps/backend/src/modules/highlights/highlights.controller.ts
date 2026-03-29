import { Controller, Get, Post, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { HighlightsService } from './highlights.service';

@Controller('highlights')
export class HighlightsController {
  constructor(private readonly highlightsService: HighlightsService) {}

  @Get()
  async findAll(@Query('userId') _userId?: number) {
    return { message: '获取高亮列表 - 待实现', data: [] };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取高亮 ${id} - 待实现`, data: null };
  }

  @Post()
  async create(@Body() _createDto: Record<string, unknown>) {
    return { message: '创建高亮 - 待实现', data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除高亮 ${id} - 待实现`, success: true };
  }
}
