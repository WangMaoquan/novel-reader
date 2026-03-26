import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReadingProgressController } from './reading-progress.controller';
import { ReadingProgressService } from './reading-progress.service';
import { BookmarkController } from './bookmark.controller';
import { BookmarkService } from './bookmark.service';
import { ReadingProgress } from './reading-progress.entity';
import { Bookmark } from './bookmark.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ReadingProgress, Bookmark])],
  controllers: [ReadingProgressController, BookmarkController],
  providers: [ReadingProgressService, BookmarkService],
  exports: [ReadingProgressService, BookmarkService],
})
export class ReadingModule {}
