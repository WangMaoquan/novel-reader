import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { BookController } from './book.controller'
import { BookService } from './book.service'
import { TxtParserService } from './txt-parser.service'
import { Book } from './book.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Book])],
  controllers: [BookController],
  providers: [BookService, TxtParserService],
  exports: [BookService, TxtParserService],
})
export class BookModule {}
