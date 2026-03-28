import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Chapters } from './chapters.entity';
import { BookFilesModule } from '../book-files/book-files.module';

@Module({
  imports: [TypeOrmModule.forFeature([Chapters]), BookFilesModule],
  exports: [TypeOrmModule],
})
export class ChaptersModule {}
