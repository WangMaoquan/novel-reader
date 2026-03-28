import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManifestItems } from './manifest-items.entity';
import { BookFilesModule } from '../book-files/book-files.module';

@Module({
  imports: [TypeOrmModule.forFeature([ManifestItems]), BookFilesModule],
  exports: [TypeOrmModule],
})
export class ManifestItemsModule {}
