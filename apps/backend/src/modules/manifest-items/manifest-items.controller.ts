import { Controller, Get, Post, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { ManifestItemsService } from './manifest-items.service';

@Controller('manifest-items')
export class ManifestItemsController {
  constructor(private readonly manifestItemsService: ManifestItemsService) {}

  @Get()
  async findAll(@Query('bookFileId') bookFileId?: number) {
    const data = await this.manifestItemsService.findAll(bookFileId);
    return {
      message: '获取清单项列表成功',
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const item = await this.manifestItemsService.findOne(id);
    return {
      message: '获取清单项详情成功',
      data: item,
    };
  }

  @Post()
  async create(
    @Body()
    createDto: {
      bookFileId: number;
      itemId: string;
      href: string;
      mediaType?: string;
      isCover?: boolean;
    },
  ) {
    const item = await this.manifestItemsService.create(createDto);
    return {
      message: '创建清单项成功',
      data: item,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.manifestItemsService.remove(id);
    return {
      message: '删除清单项成功',
      success: true,
    };
  }
}
