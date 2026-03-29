import { Controller, Get, Post, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { ManifestItemsService } from './manifest-items.service';

@Controller('manifest-items')
export class ManifestItemsController {
  constructor(private readonly manifestItemsService: ManifestItemsService) {}

  @Get()
  async findAll(@Query('bookFileId') _bookFileId?: number) {
    return { message: '获取清单项列表 - 待实现', data: [] };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取清单项 ${id} - 待实现`, data: null };
  }

  @Post()
  async create(@Body() _createDto: Record<string, unknown>) {
    return { message: '创建清单项 - 待实现', data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除清单项 ${id} - 待实现`, success: true };
  }
}
