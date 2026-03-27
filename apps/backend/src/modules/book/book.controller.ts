import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  UseGuards,
  Request,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { BookService } from './book.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Book } from './book.entity';
import { Chapter } from './chapter.entity';

@Controller('books')
@UseGuards(JwtAuthGuard)
export class BookController {
  constructor(private bookService: BookService) {}

  @Get()
  findAll(@Request() req: { user: { id: string } }): Promise<Book[]> {
    return this.bookService.findAll(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: { user: { id: string } }): Promise<Book> {
    return this.bookService.findOne(id, req.user.id);
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      dest: 'uploads/',
      limits: { fileSize: 50 * 1024 * 1024 },
    }),
  )
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Request() req: { user: { id: string } },
  ): Promise<Book> {
    if (!file) {
      throw new BadRequestException('请上传文件');
    }
    const ext = file.originalname.toLowerCase().split('.').pop();
    if (!['txt', 'epub'].includes(ext || '')) {
      throw new BadRequestException('只支持 TXT 和 EPUB 格式');
    }
    return this.bookService.uploadAndCreate(req.user.id, file);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @Request() req: { user: { id: string } },
  ): Promise<{ success: boolean }> {
    await this.bookService.remove(id, req.user.id);
    return { success: true };
  }

  @Get(':id/content')
  async getContent(
    @Param('id') id: string,
    @Request() req: { user: { id: string } },
  ): Promise<string> {
    return this.bookService.getContent(id, req.user.id);
  }

  @Get(':id/chapters')
  async getChapters(
    @Param('id') id: string,
    @Request() req: { user: { id: string } },
  ): Promise<Chapter[]> {
    await this.bookService.findOne(id, req.user.id);
    return this.bookService.findChaptersByBookId(id);
  }

  @Get(':id/chapters/:chapterIndex/content')
  async getChapterContent(
    @Param('id') id: string,
    @Param('chapterIndex') chapterIndex: number,
    @Request() req: { user: { id: string } },
  ): Promise<string> {
    return this.bookService.getChapterContent(id, chapterIndex, req.user.id);
  }
}
