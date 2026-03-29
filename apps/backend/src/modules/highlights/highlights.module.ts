import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Highlights } from './highlights.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';
import { HighlightsController } from './highlights.controller';
import { HighlightsService } from './highlights.service';

@Module({
  imports: [TypeOrmModule.forFeature([Highlights]), UsersModule, ChaptersModule],
  controllers: [HighlightsController],
  providers: [HighlightsService],
  exports: [HighlightsService],
})
export class HighlightsModule {}
