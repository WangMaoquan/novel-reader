import { Injectable, NotFoundException, Logger, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import * as AdmZip from 'adm-zip';
import { parseString } from 'xml2js';
import { promisify } from 'util';
import { BookFiles } from './book-files.entity';
import { BooksService } from '../books/books.service';
import { SeriesService } from '../series/series.service';
import { ChaptersService } from '../chapters/chapters.service';
import { ManifestItemsService } from '../manifest-items/manifest-items.service';
import { UserBooksService } from '../user-books/user-books.service';
import { ModuleRef } from '@nestjs/core';

const parseXml = promisify(parseString);

interface ParsedMetadata {
  title: string;
  authors: string[];
  language: string;
  publisher: string;
  description: string;
  subjects: string[];
  sourceUrl: string;
  calibreId: string | null;
  uuid: string | null;
  seriesInfo: { title: string; position: number } | null;
  coverId: string | null;
}

interface ManifestItem {
  id: string;
  href: string;
  mediaType: string;
  properties?: string;
}

interface SpineItem {
  idref: string;
}

@Injectable()
export class BookFilesService {
  private readonly logger = new Logger(BookFilesService.name);
  private readonly uploadDir = path.join(process.cwd(), 'uploads');

  constructor(
    @InjectRepository(BookFiles)
    private bookFilesRepository: Repository<BookFiles>,
    private booksService: BooksService,
    private seriesService: SeriesService,
    private manifestItemsService: ManifestItemsService,
    private userBooksService: UserBooksService,
    @Inject() private moduleRef: ModuleRef,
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

  async upload(userId: number, file: Express.Multer.File): Promise<BookFiles> {
    const ext = path.extname(file.originalname);
    const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}${ext}`;
    const filePath = path.join(this.uploadDir, filename);

    // 用文件名作为书籍标题
    const title = file.originalname.replace(ext, '');

    // 先创建 Books 记录
    const book = await this.booksService.create({
      title,
      authors: '',
      volumeNumber: 1,
    } as any);

    // 创建用户藏书记录
    await this.userBooksService.add({
      userId,
      bookId: book.id,
    });

    // 保存文件
    fs.writeFileSync(filePath, file.buffer);

    const bookFile = this.bookFilesRepository.create({
      bookId: book.id,
      filename: file.originalname,
      filePath,
      fileSize: file.size,
    });

    const saved = await this.bookFilesRepository.save(bookFile);

    if (ext.toLowerCase() === '.epub') {
      this.parseEpub(saved).catch(err => {
        this.logger.error(`EPUB 解析失败: ${err.message}`, err.stack);
      });
    }

    return saved;
  }

  async parseEpub(bookFile: BookFiles): Promise<void> {
    this.logger.log(`开始解析 EPUB: ${bookFile.filePath}`);

    // 1. 解压 EPUB
    const zip = new AdmZip(bookFile.filePath);

    // 2. 获取 OPF 文件路径
    const opfPath = await this.getOpfPath(zip);
    const opfDir = path.dirname(opfPath);
    this.logger.debug(`OPF 路径: ${opfPath}`);

    // 3. 解析 OPF 文件
    const opfContent = zip.readAsText(opfPath);
    const opf = (await parseXml(opfContent)) as any;

    const metadata = this.extractMetadata(opf);
    const manifestItems = this.extractManifest(opf);
    const spineItems = this.extractSpine(opf);

    this.logger.debug(`标题: ${metadata.title}`);
    this.logger.debug(`作者: ${metadata.authors.join(', ')}`);
    this.logger.debug(`章节数: ${spineItems.length}`);

    // 4. 更新书籍信息
    await this.updateBookFromMetadata(bookFile.bookId, metadata);

    // 5. 保存 manifest_items
    await this.saveManifestItems(bookFile.id, manifestItems);

    // 6. 动态获取ChaptersService并保存章节
    const chaptersService = this.moduleRef.get(ChaptersService, { strict: false });
    await this.saveChapters(bookFile.id, spineItems, manifestItems, zip, opfDir, chaptersService);

    // 7. 更新 bookFile 信息
    const tocId = this.extractTocId(opf);
    bookFile.tocId = tocId || undefined;
    await this.bookFilesRepository.save(bookFile);
  }

  private async getOpfPath(zip: AdmZip): Promise<string> {
    const containerXml = zip.readAsText('META-INF/container.xml');
    const container = (await parseXml(containerXml)) as any;

    const rootfiles = container.container.rootfiles[0].rootfile;
    const rootfile = Array.isArray(rootfiles) ? rootfiles[0] : rootfiles;

    return rootfile.$['full-path'];
  }

  private extractMetadata(opf: any): ParsedMetadata {
    const pkg = opf.package || opf;
    const metadata = pkg.metadata || pkg;

    return {
      title: this.getMetadataText(metadata['dc:title']),
      authors: this.getMetadataArray(metadata['dc:creator']),
      language: this.getMetadataText(metadata['dc:language']),
      publisher: this.getMetadataText(metadata['dc:publisher']),
      description: this.getMetadataText(metadata['dc:description']),
      subjects: this.getMetadataArray(metadata['dc:subject']),
      sourceUrl: this.getMetadataText(metadata['dc:source']),
      calibreId: this.extractCalibreId(metadata['dc:identifier']),
      uuid: this.extractUuid(metadata['dc:identifier']),
      seriesInfo: this.extractSeriesInfo(metadata['opf:meta'] || metadata.meta),
      coverId: this.extractCoverId(metadata.meta || metadata['opf:meta']),
    };
  }

  private extractManifest(opf: any): ManifestItem[] {
    const pkg = opf.package || opf;
    const manifest = pkg.manifest || pkg;
    const items = manifest.item || [];

    return items.map((item: any) => ({
      id: item.$.id,
      href: item.$.href,
      mediaType: item.$['media-type'] || '',
      properties: item.$.properties,
    }));
  }

  private extractSpine(opf: any): SpineItem[] {
    const pkg = opf.package || opf;
    const spine = pkg.spine || pkg;
    const itemrefs = spine.itemref || [];

    return itemrefs.map((item: any) => ({
      idref: item.$.idref,
    }));
  }

  private extractTocId(opf: any): string | null {
    const pkg = opf.package || opf;
    const spine = pkg.spine || pkg;
    return spine.$?.toc || null;
  }

  private getMetadataText(field: any): string {
    if (!field) return '';
    if (typeof field === 'string') return field;
    if (Array.isArray(field) && field[0]) {
      return field[0]._ || field[0];
    }
    return '';
  }

  private getMetadataArray(field: any): string[] {
    if (!field) return [];
    if (!Array.isArray(field)) field = [field];
    return field.map((item: any) => item._ || item).filter(Boolean);
  }

  private extractCalibreId(identifiers: any): string | null {
    if (!identifiers) return null;
    const arr = Array.isArray(identifiers) ? identifiers : [identifiers];
    for (const id of arr) {
      const value = typeof id === 'string' ? id : id._ || id;
      if (typeof value === 'string' && value.startsWith('calibre:')) {
        return value.replace('calibre:', '');
      }
    }
    return null;
  }

  private extractUuid(identifiers: any): string | null {
    if (!identifiers) return null;
    const arr = Array.isArray(identifiers) ? identifiers : [identifiers];
    for (const id of arr) {
      const value = typeof id === 'string' ? id : id._ || id;
      if (typeof value === 'string' && value.startsWith('uuid:')) {
        return value.replace('uuid:', '');
      }
    }
    return null;
  }

  private extractSeriesInfo(metaItems: any): { title: string; position: number } | null {
    if (!metaItems || !Array.isArray(metaItems)) return null;

    // 查找 belongs-to-collection 属性
    const collectionItem = metaItems.find((m: any) => m.$?.property === 'belongs-to-collection');
    if (!collectionItem) return null;

    const collectionId = collectionItem.$.id;
    const positionItem = metaItems.find(
      (m: any) => m.$?.refines === `#${collectionId}` && m.$?.property === 'group-position',
    );

    return {
      title: collectionItem._ || '',
      position: parseInt(positionItem?._ || '1', 10),
    };
  }

  private extractCoverId(metaItems: any): string | null {
    if (!metaItems || !Array.isArray(metaItems)) return null;

    const coverMeta = metaItems.find((m: any) => m.$?.name === 'cover');
    return coverMeta?.$?.content || null;
  }

  private async updateBookFromMetadata(bookId: number, metadata: ParsedMetadata): Promise<void> {
    let seriesId: number | undefined;

    // 处理系列信息
    if (metadata.seriesInfo?.title) {
      let series = await this.seriesService.findByTitle(metadata.seriesInfo.title);
      if (!series) {
        series = await this.seriesService.create({
          title: metadata.seriesInfo.title,
        });
      }
      seriesId = series.id;
    }

    const bookData: Record<string, any> = {
      title: metadata.title,
      authors: metadata.authors.join(', '),
      language: metadata.language || 'zh',
      publisher: metadata.publisher,
      description: metadata.description,
      subjects: metadata.subjects,
      sourceUrl: metadata.sourceUrl,
      calibreId: metadata.calibreId,
      uuid: metadata.uuid,
    };

    if (seriesId) {
      bookData.seriesId = seriesId;
      bookData.volumeNumber = metadata.seriesInfo?.position || 1;
    }

    await this.booksService.update(bookId, bookData);
  }

  private async saveManifestItems(bookFileId: number, items: ManifestItem[]): Promise<void> {
    const manifestData = items.map(item => ({
      bookFileId,
      itemId: item.id,
      href: item.href,
      mediaType: item.mediaType,
      isCover: item.properties?.includes('cover-image') || false,
    }));

    await this.manifestItemsService.batchCreate(manifestData);
  }

  private async saveChapters(
    bookFileId: number,
    spineItems: SpineItem[],
    manifestItems: ManifestItem[],
    zip: AdmZip,
    opfDir: string,
    chaptersService: ChaptersService,
  ): Promise<void> {
    // 构建 idref -> href 映射
    const manifestMap = new Map(manifestItems.map(item => [item.id, item.href]));

    const chaptersData: Record<string, any>[] = [];

    for (let i = 0; i < spineItems.length; i++) {
      const idref = spineItems[i].idref;
      const href = manifestMap.get(idref);

      if (!href) continue;

      // 过滤掉封面和版权页
      const lowerHref = href.toLowerCase();
      if (lowerHref.includes('cover') || lowerHref.includes('credit')) {
        continue;
      }

      // 读取章节内容
      const contentPath = path.join(opfDir, href).replace(/\\/g, '/');
      let content = '';
      try {
        content = zip.readAsText(contentPath);
      } catch {
        this.logger.warn(`无法读取章节内容: ${contentPath}`);
      }

      // 提取标题
      const title = this.extractChapterTitle(content, idref);

      chaptersData.push({
        bookFileId,
        spineIndex: i,
        href,
        title,
        content,
        wordCount: this.countWords(content),
      });
    }

    if (chaptersData.length > 0) {
      await chaptersService.batchCreate(chaptersData);
    }
  }

  private extractChapterTitle(html: string, idref: string): string {
    // 尝试从 <title> 提取
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (titleMatch && titleMatch[1].trim()) {
      return titleMatch[1].trim();
    }

    // 尝试从 <h1>-<h6> 提取
    const hMatch = html.match(/<h[1-6][^>]*>([^<]+)<\/h[1-6]>/i);
    if (hMatch && hMatch[1].trim()) {
      return hMatch[1].trim();
    }

    // 从 idref 生成默认标题
    const match = idref.match(/chapter(\d+)/i);
    if (match) {
      return `第${parseInt(match[1], 10)}章`;
    }

    return idref.replace(/\.xhtml?$/i, '');
  }

  private countWords(html: string): number {
    const text = html.replace(/<[^>]+>/g, '').replace(/\s+/g, '');
    return text.length;
  }

  async remove(id: number): Promise<void> {
    const bookFile = await this.findOne(id);

    if (fs.existsSync(bookFile.filePath)) {
      fs.unlinkSync(bookFile.filePath);
    }

    await this.bookFilesRepository.remove(bookFile);
  }
}
