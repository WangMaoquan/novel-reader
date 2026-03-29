import { Injectable } from '@nestjs/common';
import { BookFiles } from './book-files.entity';

@Injectable()
export class BookFilesService {
  async findAll(_bookId?: number): Promise<{ data: BookFiles[]; total: number }> {
    console.log(`查找文件列表`);
    return { data: [], total: 0 };
  }

  async findOne(id: number): Promise<BookFiles | null> {
    console.log(`查找文件: ID=${id}`);
    return null;
  }

  async upload(_file: Record<string, unknown>): Promise<BookFiles> {
    console.log('上传文件');
    return {} as BookFiles;
  }

  async remove(id: number): Promise<void> {
    console.log(`删除文件: ID=${id}`);
  }
}
