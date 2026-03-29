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
  async findAll(@Query('bookFileId') bookFileId?: number) {
    const result = await this.chaptersService.findAll(bookFileId);
    return {
      message: '获取章节列表成功',
      data: result.data,
      total: result.total,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const chapter = await this.chaptersService.findOne(id);
    return {
      message: '获取章节详情成功',
      data: chapter,
    };
  }

  @Post()
  async create(
    @Body()
    createChapterDto: {
      bookFileId: number;
      spineIndex: number;
      href: string;
      title?: string;
      content?: string;
    },
  ) {
    const chapter = await this.chaptersService.create(createChapterDto);
    return {
      message: '创建章节成功',
      data: chapter,
    };
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateChapterDto: { title?: string; content?: string; wordCount?: number },
  ) {
    const chapter = await this.chaptersService.update(id, updateChapterDto);
    return {
      message: '更新章节成功',
      data: chapter,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.chaptersService.remove(id);
    return {
      message: '删除章节成功',
      success: true,
    };
  }
}
