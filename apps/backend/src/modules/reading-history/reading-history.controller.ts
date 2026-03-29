import { Controller, Get, Post, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { ReadingHistoryService } from './reading-history.service';

@Controller('reading-history')
export class ReadingHistoryController {
  constructor(private readonly readingHistoryService: ReadingHistoryService) {}

  @Get()
  async findAll(@Query('userId') _userId?: number) {
    return { message: '获取阅读历史 - 待实现', data: [] };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取阅读历史 ${id} - 待实现`, data: null };
  }

  @Post()
  async create(@Body() _createDto: Record<string, unknown>) {
    return { message: '创建阅读历史 - 待实现', data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除阅读历史 ${id} - 待实现`, success: true };
  }
}
