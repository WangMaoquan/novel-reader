import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Books } from './books.entity';
import { SeriesModule } from '../series/series.module';

@Module({
  imports: [TypeOrmModule.forFeature([Books]), SeriesModule],
  exports: [TypeOrmModule],
})
export class BooksModule {}
