import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Highlights } from './highlights.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';

@Module({
  imports: [TypeOrmModule.forFeature([Highlights]), UsersModule, ChaptersModule],
  exports: [TypeOrmModule],
})
export class HighlightsModule {}
