import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  ParseIntPipe,
  UploadedFile,
  Body,
} from '@nestjs/common';
import { BookFilesService } from './book-files.service';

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
  async upload(@Body('bookId') bookId: number, @UploadedFile() file: Express.Multer.File) {
    const bookFile = await this.bookFilesService.upload(bookId, file);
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
