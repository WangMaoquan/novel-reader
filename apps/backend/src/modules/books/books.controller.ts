import { Controller, Get, Delete, Param, Query, ParseIntPipe } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  async findAll(@Query('page') page?: number, @Query('limit') limit?: number) {
    const result = await this.booksService.findAll(page, limit);
    return {
      message: '获取书籍列表成功',
      data: result.data,
      total: result.total,
      page: page || 1,
      limit: limit || 10,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const book = await this.booksService.findOne(id);
    return {
      message: '获取书籍详情成功',
      data: book,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.booksService.remove(id);
    return {
      message: '删除书籍成功',
      success: true,
    };
  }
}
