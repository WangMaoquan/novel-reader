import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Series } from './series.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Series])],
  exports: [TypeOrmModule],
})
export class SeriesModule {}
