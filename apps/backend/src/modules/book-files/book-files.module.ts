import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookFiles } from './book-files.entity';
import { BooksModule } from '../books/books.module';

@Module({
  imports: [TypeOrmModule.forFeature([BookFiles]), BooksModule],
  exports: [TypeOrmModule],
})
export class BookFilesModule {}
