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
import { HighlightsService } from './highlights.service';

@Controller('highlights')
export class HighlightsController {
  constructor(private readonly highlightsService: HighlightsService) {}

  @Get()
  async findAll(@Query('userId') userId?: number) {
    const data = await this.highlightsService.findAll(userId);
    return {
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const highlight = await this.highlightsService.findOne(id);
    return {
      data: highlight,
    };
  }

  @Post()
  async create(
    @Body()
    createDto: {
      userId: number;
      chapterId: number;
      startPosition: number;
      endPosition: number;
      highlightColor?: string;
      note?: string;
    },
  ) {
    const highlight = await this.highlightsService.create(createDto);
    return {
      data: highlight,
    };
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    updateDto: {
      startPosition?: number;
      endPosition?: number;
      highlightColor?: string;
      note?: string;
    },
  ) {
    const highlight = await this.highlightsService.update(id, updateDto);
    return {
      data: highlight,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.highlightsService.remove(id);
    return {
      success: true,
    };
  }
}
