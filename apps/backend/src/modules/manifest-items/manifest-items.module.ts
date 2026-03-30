import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManifestItems } from './manifest-items.entity';
import { ManifestItemsService } from './manifest-items.service';

@Module({
  imports: [TypeOrmModule.forFeature([ManifestItems])],
  providers: [ManifestItemsService],
  exports: [ManifestItemsService],
})
export class ManifestItemsModule {}
