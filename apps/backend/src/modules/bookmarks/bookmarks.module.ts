import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Bookmarks } from './bookmarks.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';

@Module({
  imports: [TypeOrmModule.forFeature([Bookmarks]), UsersModule, ChaptersModule],
  exports: [TypeOrmModule],
})
export class BookmarksModule {}
