import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Books } from './books.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Books)
    private booksRepository: Repository<Books>,
  ) {}

  async findAll(page: number = 1, limit: number = 10): Promise<{ data: Books[]; total: number }> {
    const [data, total] = await this.booksRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['series'],
    });

    return { data, total };
  }

  async findOne(id: number): Promise<Books> {
    const book = await this.booksRepository.findOne({
      where: { id },
      relations: ['series'],
    });
    if (!book) {
      throw new NotFoundException(`书籍 ${id} 不存在`);
    }
    return book;
  }

  async findBySeries(seriesId: number): Promise<Books[]> {
    return await this.booksRepository.find({
      where: { seriesId },
      order: { volumeNumber: 'ASC' },
    });
  }

  async create(bookData: Partial<Books>): Promise<Books> {
    const book = this.booksRepository.create(bookData);
    return await this.booksRepository.save(book);
  }

  async update(id: number, bookData: Partial<Books>): Promise<Books> {
    const book = await this.findOne(id);
    Object.assign(book, bookData);
    return await this.booksRepository.save(book);
  }

  async remove(id: number): Promise<void> {
    const book = await this.findOne(id);
    await this.booksRepository.remove(book);
  }
}
