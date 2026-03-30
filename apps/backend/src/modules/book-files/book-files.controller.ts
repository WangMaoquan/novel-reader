import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  Request,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { BookFilesService } from './book-files.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('book-files')
export class BookFilesController {
  constructor(private readonly bookFilesService: BookFilesService) {}

  @Get()
  async findAll(@Query('bookId') bookId?: number) {
    const result = await this.bookFilesService.findAll(bookId);
    return {
      message: '获取文件列表成功',
      data: result.data,
      total: result.total,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const bookFile = await this.bookFilesService.findOne(id);
    return {
      message: '获取文件详情成功',
      data: bookFile,
    };
  }

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @Request() req: { user: { id: number } },
    @UploadedFile() file: Express.Multer.File,
  ) {
    const bookFile = await this.bookFilesService.upload(req.user.id, file);
    return {
      message: '上传文件成功',
      data: bookFile,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.bookFilesService.remove(id);
    return {
      message: '删除文件成功',
      success: true,
    };
  }
}
