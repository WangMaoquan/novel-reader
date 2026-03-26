import {
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UploadService } from './upload.service';

@Controller('upload')
@UseGuards(JwtAuthGuard)
export class UploadController {
  constructor(private uploadService: UploadService) {}

  @Post('book')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          cb(null, 'uploads/');
        },
        filename: (_req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = file.originalname.substring(file.originalname.lastIndexOf('.'));
          cb(null, uniqueSuffix + ext);
        },
      }),
      fileFilter: (_req, file, cb) => {
        const allowedTypes = ['.txt', '.epub'];
        const ext = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
        if (!allowedTypes.includes(ext)) {
          return cb(new BadRequestException('只支持 TXT 和 EPUB 格式的文件'), false);
        }
        cb(null, true);
      },
      limits: {
        fileSize: 50 * 1024 * 1024,
      },
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File): {
    filePath: string;
    fileType: string;
    fileSize: number;
  } {
    if (!file) {
      throw new BadRequestException('请上传文件');
    }

    const ext = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
    return {
      filePath: file.path,
      fileType: ext.substring(1),
      fileSize: file.size,
    };
  }
}
