import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserBooks } from './user-books.entity';
import { UsersModule } from '../users/users.module';
import { ChaptersModule } from '../chapters/chapters.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserBooks]), UsersModule, ChaptersModule],
  exports: [TypeOrmModule],
})
export class UserBooksModule {}
