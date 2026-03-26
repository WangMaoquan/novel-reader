import { Controller, Post, Body, Get, Param, Delete, UseGuards } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger'
import { BookmarkService } from './bookmark.service'
import { CreateBookmarkDto } from './dto/create-bookmark.dto'
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard'
import { CurrentUser } from '../../auth/decorators/current-user.decorator'

@ApiTags('bookmarks')
@Controller('bookmarks')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BookmarkController {
  constructor(private readonly bookmarkService: BookmarkService) {}

  @Post()
  @ApiOperation({ summary: '创建书签' })
  @ApiResponse({ status: 201, description: '书签创建成功' })
  async createBookmark(
    @Body() createBookmarkDto: CreateBookmarkDto,
    @CurrentUser('id') userId: string
  ) {
    return this.bookmarkService.createBookmark(userId, createBookmarkDto)
  }

  @Get('book/:bookId')
  @ApiOperation({ summary: '获取书籍的书签列表' })
  @ApiResponse({ status: 200, description: '返回书签列表' })
  async getBookmarksByBook(@Param('bookId') bookId: string, @CurrentUser('id') userId: string) {
    return this.bookmarkService.getBookmarksByBook(userId, bookId)
  }

  @Get(':id')
  @ApiOperation({ summary: '获取书签详情' })
  @ApiResponse({ status: 200, description: '返回书签详情' })
  async getBookmark(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.bookmarkService.getBookmark(id, userId)
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除书签' })
  @ApiResponse({ status: 200, description: '书签删除成功' })
  async deleteBookmark(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.bookmarkService.deleteBookmark(id, userId)
  }
}
