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
import { UserBooksService } from './user-books.service';

@Controller('user-books')
export class UserBooksController {
  constructor(private readonly userBooksService: UserBooksService) {}

  @Get()
  async findAll(@Query('userId') userId?: number) {
    const data = await this.userBooksService.findAll(userId);
    return {
      message: '获取用户藏书列表成功',
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const userBook = await this.userBooksService.findOne(id);
    return {
      message: '获取用户藏书详情成功',
      data: userBook,
    };
  }

  @Post()
  async add(@Body() addBookDto: { userId: number; bookId: number }) {
    const userBook = await this.userBooksService.add(addBookDto);
    return {
      message: '添加用户藏书成功',
      data: userBook,
    };
  }

  @Put(':id/progress')
  async updateProgress(
    @Param('id', ParseIntPipe) id: number,
    @Body() progressDto: { currentChapterId?: number; readingProgress?: number },
  ) {
    const userBook = await this.userBooksService.updateProgress(id, progressDto);
    return {
      message: '更新阅读进度成功',
      data: userBook,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.userBooksService.remove(id);
    return {
      message: '移除用户藏书成功',
      success: true,
    };
  }
}
