import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Book } from './book.entity'

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private bookRepository: Repository<Book>
  ) {}

  async findAll(userId: string): Promise<Book[]> {
    return this.bookRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    })
  }

  async findOne(id: string, userId: string): Promise<Book> {
    const book = await this.bookRepository.findOne({
      where: { id, userId },
    })
    if (!book) {
      throw new NotFoundException('书籍不存在')
    }
    return book
  }

  async create(
    userId: string,
    data: {
      title: string
      author?: string
      cover?: string
      filePath: string
      fileType: string
      fileSize: number
      totalChapters: number
      chapters: Array<{ index: number; title: string; href?: string }>
    }
  ): Promise<Book> {
    const book = this.bookRepository.create({
      ...data,
      userId,
    })
    return this.bookRepository.save(book)
  }

  async remove(id: string, userId: string): Promise<void> {
    const book = await this.findOne(id, userId)
    await this.bookRepository.remove(book)
  }
}
