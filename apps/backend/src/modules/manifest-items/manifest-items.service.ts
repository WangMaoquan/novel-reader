import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ManifestItems } from './manifest-items.entity';

@Injectable()
export class ManifestItemsService {
  constructor(
    @InjectRepository(ManifestItems)
    private manifestItemsRepository: Repository<ManifestItems>,
  ) {}

  async findAll(bookFileId?: number): Promise<ManifestItems[]> {
    const where = bookFileId ? { bookFileId } : {};
    return await this.manifestItemsRepository.find({
      where,
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<ManifestItems> {
    const item = await this.manifestItemsRepository.findOne({
      where: { id },
      relations: ['bookFile'],
    });
    if (!item) {
      throw new NotFoundException(`清单项 ${id} 不存在`);
    }
    return item;
  }

  async findByBookFile(bookFileId: number): Promise<ManifestItems[]> {
    return await this.manifestItemsRepository.find({
      where: { bookFileId },
      order: { id: 'ASC' },
    });
  }

  async create(data: {
    bookFileId: number;
    itemId: string;
    href: string;
    mediaType?: string;
    isCover?: boolean;
  }): Promise<ManifestItems> {
    const item = this.manifestItemsRepository.create(data);
    return await this.manifestItemsRepository.save(item);
  }

  async batchCreate(items: Partial<ManifestItems>[]): Promise<ManifestItems[]> {
    const entities = this.manifestItemsRepository.create(items);
    return await this.manifestItemsRepository.save(entities);
  }

  async remove(id: number): Promise<void> {
    const item = await this.findOne(id);
    await this.manifestItemsRepository.remove(item);
  }

  async removeByBookFile(bookFileId: number): Promise<void> {
    await this.manifestItemsRepository.delete({ bookFileId });
  }
}
