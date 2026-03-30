import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookFiles } from './book-files.entity';
import { BooksModule } from '../books/books.module';
import { SeriesModule } from '../series/series.module';
import { ManifestItemsModule } from '../manifest-items/manifest-items.module';
import { UserBooksModule } from '../user-books/user-books.module';
import { BookFilesController } from './book-files.controller';
import { BookFilesService } from './book-files.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookFiles]),
    forwardRef(() => BooksModule),
    forwardRef(() => SeriesModule),
    forwardRef(() => ManifestItemsModule),
    forwardRef(() => UserBooksModule),
  ],
  controllers: [BookFilesController],
  providers: [BookFilesService],
  exports: [BookFilesService],
})
export class BookFilesModule {}
