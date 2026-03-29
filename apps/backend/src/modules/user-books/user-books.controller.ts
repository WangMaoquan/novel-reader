import { Controller, Get, Post, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { UserBooksService } from './user-books.service';

@Controller('user-books')
export class UserBooksController {
  constructor(private readonly userBooksService: UserBooksService) {}

  @Get()
  async findAll(@Query('userId') _userId?: number) {
    return { message: '获取用户藏书列表 - 待实现', data: [] };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取用户藏书 ${id} - 待实现`, data: null };
  }

  @Post()
  async add(@Body() _addBookDto: Record<string, unknown>) {
    return { message: '添加用户藏书 - 待实现', data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `移除用户藏书 ${id} - 待实现`, success: true };
  }
}
