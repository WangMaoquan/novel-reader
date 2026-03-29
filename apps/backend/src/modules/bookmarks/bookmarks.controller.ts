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
import { BookmarksService } from './bookmarks.service';

@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Get()
  async findAll(@Query('userId') userId?: number) {
    const data = await this.bookmarksService.findAll(userId);
    return {
      message: '获取书签列表成功',
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const bookmark = await this.bookmarksService.findOne(id);
    return {
      message: '获取书签详情成功',
      data: bookmark,
    };
  }

  @Post()
  async create(
    @Body() createDto: { userId: number; chapterId: number; position: number; note?: string },
  ) {
    const bookmark = await this.bookmarksService.create(createDto);
    return {
      message: '创建书签成功',
      data: bookmark,
    };
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: { position?: number; note?: string },
  ) {
    const bookmark = await this.bookmarksService.update(id, updateDto);
    return {
      message: '更新书签成功',
      data: bookmark,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.bookmarksService.remove(id);
    return {
      message: '删除书签成功',
      success: true,
    };
  }
}
