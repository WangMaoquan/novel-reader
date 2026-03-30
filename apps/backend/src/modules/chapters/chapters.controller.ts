import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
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
}
