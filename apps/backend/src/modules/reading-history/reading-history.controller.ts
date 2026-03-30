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
import { ReadingHistoryService } from './reading-history.service';

@Controller('reading-history')
export class ReadingHistoryController {
  constructor(private readonly readingHistoryService: ReadingHistoryService) {}

  @Get()
  async findAll(@Query('userId') userId?: number) {
    const data = await this.readingHistoryService.findAll(userId);
    return {
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const history = await this.readingHistoryService.findOne(id);
    return {
      data: history,
    };
  }

  @Post()
  async create(@Body() createDto: { userId: number; chapterId: number; position?: number }) {
    const history = await this.readingHistoryService.create(createDto);
    return {
      data: history,
    };
  }

  @Put(':id/position')
  async updatePosition(
    @Param('id', ParseIntPipe) id: number,
    @Body() positionDto: { position: number },
  ) {
    const history = await this.readingHistoryService.updatePosition(id, positionDto.position);
    return {
      data: history,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.readingHistoryService.remove(id);
    return {
      success: true,
    };
  }
}
