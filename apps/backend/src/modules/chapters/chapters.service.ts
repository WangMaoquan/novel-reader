import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Chapters } from './chapters.entity';

@Injectable()
export class ChaptersService {
  constructor(
    @InjectRepository(Chapters)
    private chaptersRepository: Repository<Chapters>,
  ) {}

  async findAll(bookFileId?: number): Promise<{ data: Chapters[]; total: number }> {
    const where = bookFileId ? { bookFileId } : {};
    const [data, total] = await this.chaptersRepository.findAndCount({
      where,
      order: { spineIndex: 'ASC' },
    });

    return { data, total };
  }

  async findOne(id: number): Promise<Chapters> {
    const chapter = await this.chaptersRepository.findOne({
      where: { id },
      relations: ['bookFile'],
    });
    if (!chapter) {
      throw new NotFoundException(`章节 ${id} 不存在`);
    }
    return chapter;
  }

  async findByBookFile(bookFileId: number): Promise<Chapters[]> {
    return await this.chaptersRepository.find({
      where: { bookFileId },
      order: { spineIndex: 'ASC' },
    });
  }

  async create(chapterData: Partial<Chapters>): Promise<Chapters> {
    const chapter = this.chaptersRepository.create(chapterData);
    return await this.chaptersRepository.save(chapter);
  }

  async batchCreate(chaptersData: Partial<Chapters>[]): Promise<Chapters[]> {
    const chapters = this.chaptersRepository.create(chaptersData);
    return await this.chaptersRepository.save(chapters);
  }

  async update(id: number, chapterData: Partial<Chapters>): Promise<Chapters> {
    const chapter = await this.findOne(id);
    Object.assign(chapter, chapterData);
    return await this.chaptersRepository.save(chapter);
  }

  async remove(id: number): Promise<void> {
    const chapter = await this.findOne(id);
    await this.chaptersRepository.remove(chapter);
  }
}
