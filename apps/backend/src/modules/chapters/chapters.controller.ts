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
import { ChaptersService } from './chapters.service';

@Controller('chapters')
export class ChaptersController {
  constructor(private readonly chaptersService: ChaptersService) {}

  @Get()
  async findAll(@Query('bookFileId') _bookFileId?: number) {
    return { message: '获取章节列表 - 待实现', data: [], total: 0 };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取章节 ${id} - 待实现`, data: null };
  }

  @Get(':id/content')
  async getContent(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取章节 ${id} 内容 - 待实现`, content: '' };
  }

  @Post()
  async create(@Body() _createChapterDto: Record<string, unknown>) {
    return { message: '创建章节 - 待实现', data: null };
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() _updateChapterDto: Record<string, unknown>,
  ) {
    return { message: `更新章节 ${id} - 待实现`, data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除章节 ${id} - 待实现`, success: true };
  }
}
