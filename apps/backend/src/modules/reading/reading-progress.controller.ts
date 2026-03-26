import { Controller, Post, Body, Get, Param, Delete, Put, UseGuards } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger'
import { ReadingProgressService } from './reading-progress.service'
import { SaveReadingProgressDto } from './dto/save-reading-progress.dto'
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard'
import { CurrentUser } from '../../auth/decorators/current-user.decorator'

@ApiTags('reading-progress')
@Controller('reading-progress')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ReadingProgressController {
  constructor(private readonly readingProgressService: ReadingProgressService) {}

  @Post()
  @ApiOperation({ summary: '保存阅读进度' })
  @ApiResponse({ status: 201, description: '阅读进度保存成功' })
  async saveProgress(
    @Body() saveReadingProgressDto: SaveReadingProgressDto,
    @CurrentUser('id') userId: string
  ) {
    return this.readingProgressService.saveProgress(userId, saveReadingProgressDto)
  }

  @Get('book/:bookId')
  @ApiOperation({ summary: '获取书籍的阅读进度' })
  @ApiResponse({ status: 200, description: '返回阅读进度信息' })
  async getProgress(@Param('bookId') bookId: string, @CurrentUser('id') userId: string) {
    return this.readingProgressService.getProgress(userId, bookId)
  }

  @Put('book/:bookId')
  @ApiOperation({ summary: '更新阅读进度' })
  @ApiResponse({ status: 200, description: '阅读进度更新成功' })
  async updateProgress(
    @Param('bookId') bookId: string,
    @Body() updateData: Partial<SaveReadingProgressDto>,
    @CurrentUser('id') userId: string
  ) {
    return this.readingProgressService.updateProgress(userId, bookId, updateData)
  }

  @Delete('book/:bookId')
  @ApiOperation({ summary: '删除阅读进度' })
  @ApiResponse({ status: 200, description: '阅读进度删除成功' })
  async deleteProgress(@Param('bookId') bookId: string, @CurrentUser('id') userId: string) {
    return this.readingProgressService.deleteProgress(userId, bookId)
  }
}
