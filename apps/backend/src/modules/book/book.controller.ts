import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request } from '@nestjs/common'
import { BookService } from './book.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { Book } from './book.entity'

@Controller('books')
@UseGuards(JwtAuthGuard)
export class BookController {
  constructor(private bookService: BookService) {}

  @Get()
  findAll(@Request() req: { user: { id: string } }): Promise<Book[]> {
    return this.bookService.findAll(req.user.id)
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: { user: { id: string } }): Promise<Book> {
    return this.bookService.findOne(id, req.user.id)
  }

  @Post()
  create(
    @Body()
    body: {
      title: string
      author?: string
      cover?: string
      filePath: string
      fileType: string
      fileSize: number
      totalChapters: number
      chapters: Array<{ index: number; title: string; href?: string }>
    },
    @Request() req: { user: { id: string } }
  ): Promise<Book> {
    return this.bookService.create(req.user.id, body)
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @Request() req: { user: { id: string } }
  ): Promise<{ success: boolean }> {
    await this.bookService.remove(id, req.user.id)
    return { success: true }
  }
}
