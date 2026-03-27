import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './book.entity';
import { Chapter } from './chapter.entity';
import { TxtParserService } from './txt-parser.service';
import { EpubParserService } from './epub-parser.service';
import * as fs from 'fs';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>,
    @InjectRepository(Chapter)
    private chapterRepository: Repository<Chapter>,
    private txtParserService: TxtParserService,
    private epubParserService: EpubParserService,
  ) {}

  async findAll(userId: string): Promise<Book[]> {
    return this.bookRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string): Promise<Book> {
    const book = await this.bookRepository.findOne({
      where: { id, userId },
    });
    if (!book) {
      throw new NotFoundException('书籍不存在');
    }
    return book;
  }

  async create(
    userId: string,
    data: {
      title: string;
      author?: string;
      cover?: string;
      filePath: string;
      fileType: string;
      fileSize: number;
      totalChapters: number;
      chapters: Array<{ index: number; title: string; href?: string; content?: string }>;
    },
  ): Promise<Book> {
    const { chapters: _chapters, ...bookData } = data;

    const queryRunner = this.bookRepository.manager.connection.createQueryRunner();
    await queryRunner.connect();

    const bookId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await queryRunner.query(
      `INSERT INTO books (id, title, author, cover, "filePath", "fileType", "fileSize", "totalChapters", "userId", "createdAt")
       VALUES ('${bookId}', '${bookData.title}', '${bookData.author || ''}', '${bookData.cover || ''}', '${bookData.filePath}', '${bookData.fileType}', ${bookData.fileSize}, ${bookData.totalChapters}, '${userId}', '${createdAt}')`,
    );

    // Create chapter records with content
    for (const chapter of _chapters) {
      const content = (chapter.content || '').replace(/'/g, "''");
      await queryRunner.query(
        `INSERT INTO chapters (id, "index", title, href, content, "bookId") VALUES ('${crypto.randomUUID()}', ${chapter.index}, '${chapter.title}', '${chapter.href || ''}', '${content}', '${bookId}')`,
      );
    }

    await queryRunner.release();

    return this.findOne(bookId, userId);
  }

  async findChaptersByBookId(bookId: string): Promise<Chapter[]> {
    return this.chapterRepository.find({
      where: { bookId },
      order: { index: 'ASC' },
    });
  }

  async uploadAndCreate(userId: string, file: Express.Multer.File): Promise<Book> {
    const fileType = file.originalname.toLowerCase().split('.').pop();

    let title = file.originalname.replace(/\.[^.]+$/, '');
    let author: string | undefined;
    let cover: string | undefined;
    let chapters: Array<{ index: number; title: string; href?: string }>;
    let totalChapters: number;

    if (fileType === 'txt') {
      const result = await this.txtParserService.parse(file.path);
      chapters = this.txtParserService.getChapterList(result.chapters);
      totalChapters = result.totalChapters;
    } else if (fileType === 'epub') {
      const result = await this.epubParserService.parse(file.path);
      title = result.metadata.title || title;
      author = result.metadata.author;
      cover = result.metadata.cover;
      chapters = this.epubParserService.getChapterList(result.chapters);
      totalChapters = result.totalChapters;
    } else {
      throw new BadRequestException('不支持的文件类型');
    }

    return this.create(userId, {
      title,
      author,
      cover,
      filePath: file.path,
      fileType: fileType || '',
      fileSize: file.size,
      totalChapters,
      chapters,
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    const book = await this.findOne(id, userId);
    if (book.filePath && fs.existsSync(book.filePath)) {
      fs.unlinkSync(book.filePath);
    }
    await this.bookRepository.remove(book);
  }

  async getContent(id: string, userId: string): Promise<string> {
    const book = await this.findOne(id, userId);
    if (!book.filePath || !fs.existsSync(book.filePath)) {
      throw new NotFoundException('书籍文件不存在');
    }
    return fs.readFileSync(book.filePath, 'utf-8');
  }

  async getChapterContent(bookId: string, chapterIndex: number, userId: string): Promise<string> {
    await this.findOne(bookId, userId);

    // 直接从数据库读取预解析的章节内容
    const chapters = await this.chapterRepository.find({
      where: { bookId },
      order: { index: 'ASC' },
    });

    const chapter = chapters[chapterIndex];

    if (!chapter) {
      throw new NotFoundException('章节不存在');
    }

    return chapter.content || '';
  }
}
