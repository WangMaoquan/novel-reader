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
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const bookmark = await this.bookmarksService.findOne(id);
    return {
      data: bookmark,
    };
  }

  @Post()
  async create(
    @Body() createDto: { userId: number; chapterId: number; position: number; note?: string },
  ) {
    const bookmark = await this.bookmarksService.create(createDto);
    return {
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
      data: bookmark,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.bookmarksService.remove(id);
    return {
      success: true,
    };
  }
}
