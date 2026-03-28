import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReadingHistory } from './reading-history.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';

@Module({
  imports: [TypeOrmModule.forFeature([ReadingHistory]), UsersModule, ChaptersModule],
  exports: [TypeOrmModule],
})
export class ReadingHistoryModule {}
