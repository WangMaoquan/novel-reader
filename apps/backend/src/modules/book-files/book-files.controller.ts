import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  ParseIntPipe,
  UploadedFile,
} from '@nestjs/common';
import { BookFilesService } from './book-files.service';

@Controller('book-files')
export class BookFilesController {
  constructor(private readonly bookFilesService: BookFilesService) {}

  @Get()
  async findAll(@Query('bookId') _bookId?: number) {
    return { message: '获取文件列表 - 待实现', data: [], total: 0 };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return { message: `获取文件 ${id} - 待实现`, data: null };
  }

  @Post('upload')
  async upload(@UploadedFile() _file: Record<string, unknown>) {
    return { message: '上传文件 - 待实现', data: null };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return { message: `删除文件 ${id} - 待实现`, success: true };
  }
}
