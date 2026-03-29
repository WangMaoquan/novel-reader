import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReadingHistory } from './reading-history.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';
import { ReadingHistoryController } from './reading-history.controller';
import { ReadingHistoryService } from './reading-history.service';

@Module({
  imports: [TypeOrmModule.forFeature([ReadingHistory]), UsersModule, ChaptersModule],
  controllers: [ReadingHistoryController],
  providers: [ReadingHistoryService],
  exports: [ReadingHistoryService],
})
export class ReadingHistoryModule {}
