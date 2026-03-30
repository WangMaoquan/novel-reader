import {
  Controller,
  Post,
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
}
