import { Injectable } from '@nestjs/common';
import { ManifestItems } from './manifest-items.entity';

@Injectable()
export class ManifestItemsService {
  async findAll(bookFileId?: number): Promise<ManifestItems[]> {
    console.log(`查找清单项列表: bookFileId=${bookFileId}`);
    return [];
  }

  async findOne(id: number): Promise<ManifestItems | null> {
    console.log(`查找清单项: ID=${id}`);
    return null;
  }

  async create(data: Partial<ManifestItems>): Promise<ManifestItems> {
    console.log('创建清单项:', data);
    return {} as ManifestItems;
  }

  async remove(id: number): Promise<void> {
    console.log(`删除清单项: ID=${id}`);
  }
}
