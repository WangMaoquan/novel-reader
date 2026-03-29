import { Controller, Get, Post, Delete, Param, Query, ParseIntPipe } from '@nestjs/common';
import { BookmarksService } from './bookmarks.service';

@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Get()
  async findAll(@Query('userId') _userId?: number) {
    return { message: '获取书签列表 - 待实现', data: [] };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取书签 ${id} - 待实现`, data: null };
  }

  @Post()
  async create(@Body() _createDto: Record<string, unknown>) {
    return { message: '创建书签 - 待实现', data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除书签 ${id} - 待实现`, success: true };
  }
}
