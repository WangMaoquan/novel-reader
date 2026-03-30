import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ManifestItems } from './manifest-items.entity';
import { ManifestItemsController } from './manifest-items.controller';
import { ManifestItemsService } from './manifest-items.service';

@Module({
  imports: [TypeOrmModule.forFeature([ManifestItems])],
  controllers: [ManifestItemsController],
  providers: [ManifestItemsService],
  exports: [ManifestItemsService],
})
export class ManifestItemsModule {}
