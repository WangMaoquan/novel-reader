import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { BookFiles } from './book-files.entity';

@Injectable()
export class BookFilesService {
  private readonly uploadDir = path.join(process.cwd(), 'uploads');

  constructor(
    @InjectRepository(BookFiles)
    private bookFilesRepository: Repository<BookFiles>,
  ) {
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async findAll(bookId?: number): Promise<{ data: BookFiles[]; total: number }> {
    const where = bookId ? { bookId } : {};
    const [data, total] = await this.bookFilesRepository.findAndCount({
      where,
      relations: ['book'],
      order: { createdAt: 'DESC' },
    });
    return { data, total };
  }

  async findOne(id: number): Promise<BookFiles> {
    const bookFile = await this.bookFilesRepository.findOne({
      where: { id },
      relations: ['book'],
    });
    if (!bookFile) {
      throw new NotFoundException(`文件 ${id} 不存在`);
    }
    return bookFile;
  }

  async findByBook(bookId: number): Promise<BookFiles[]> {
    return await this.bookFilesRepository.find({
      where: { bookId },
      order: { createdAt: 'DESC' },
    });
  }

  async upload(bookId: number, file: Express.Multer.File): Promise<BookFiles> {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}${ext}`;
    const filePath = path.join(this.uploadDir, filename);

    fs.writeFileSync(filePath, file.buffer);

    const bookFile = this.bookFilesRepository.create({
      bookId,
      filename: file.originalname,
      filePath,
      fileSize: file.size,
    });

    const saved = await this.bookFilesRepository.save(bookFile);

    if (ext.toLowerCase() === '.epub') {
      await this.parseEpub(saved);
    }

    return saved;
  }

  async parseEpub(_bookFile: BookFiles): Promise<void> {
    // TODO: EPUB 解析逻辑待实现
    // 1. 解压 EPUB 文件
    // 2. 读取 container.xml 获取 rootfile
    // 3. 解析 OPF 文件获取 manifest 和 spine
    // 4. 提取章节内容
    // 5. 保存到 chapters 和 manifest_items 表
  }

  async remove(id: number): Promise<void> {
    const bookFile = await this.findOne(id);

    if (fs.existsSync(bookFile.filePath)) {
      fs.unlinkSync(bookFile.filePath);
    }

    await this.bookFilesRepository.remove(bookFile);
  }
}
