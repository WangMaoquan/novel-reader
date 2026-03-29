import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserBooks } from './user-books.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';
import { UserBooksController } from './user-books.controller';
import { UserBooksService } from './user-books.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserBooks]), UsersModule, ChaptersModule],
  controllers: [UserBooksController],
  providers: [UserBooksService],
  exports: [UserBooksService],
})
export class UserBooksModule {}
