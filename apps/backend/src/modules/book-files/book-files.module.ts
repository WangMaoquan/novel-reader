import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookFiles } from './book-files.entity';
import { BooksModule } from '../books/books.module';
import { BookFilesController } from './book-files.controller';
import { BookFilesService } from './book-files.service';

@Module({
  imports: [TypeOrmModule.forFeature([BookFiles]), BooksModule],
  controllers: [BookFilesController],
  providers: [BookFilesService],
  exports: [BookFilesService],
})
export class BookFilesModule {}
