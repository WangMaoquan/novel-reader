import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManifestItems } from './manifest-items.entity';
import { BookFilesModule } from '../book-files/book-files.module';
import { ManifestItemsController } from './manifest-items.controller';
import { ManifestItemsService } from './manifest-items.service';

@Module({
  imports: [TypeOrmModule.forFeature([ManifestItems]), BookFilesModule],
  controllers: [ManifestItemsController],
  providers: [ManifestItemsService],
  exports: [ManifestItemsService],
})
export class ManifestItemsModule {}
