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
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  async findAll(@Query('page') page?: number, @Query('limit') limit?: number) {
    return {
      message: '获取书籍列表 - 待实现',
      data: [],
      total: 0,
      page: page || 1,
      limit: limit || 10,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取书籍 ${id} 详情 - 待实现`, data: null };
  }

  @Get(':id/chapters')
  async getChapters(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取书籍 ${id} 章节列表 - 待实现`, data: [] };
  }

  @Post()
  async create(@Body() _createBookDto: Record<string, unknown>) {
    return { message: '创建书籍 - 待实现', data: null };
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() _updateBookDto: Record<string, unknown>,
  ) {
    return { message: `更新书籍 ${id} - 待实现`, data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除书籍 ${id} - 待实现`, success: true };
  }
}
