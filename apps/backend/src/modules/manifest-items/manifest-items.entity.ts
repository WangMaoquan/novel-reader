import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { BookFiles } from '../book-files/book-files.entity';

@Entity('manifest_items')
export class ManifestItems {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'book_file_id' })
  bookFileId!: number;

  @ManyToOne(() => BookFiles)
  @JoinColumn({ name: 'book_file_id' })
  bookFile!: BookFiles;

  @Column({ name: 'item_id', type: 'varchar', length: 200 })
  itemId!: string;

  @Column({ type: 'varchar', length: 300 })
  href!: string;

  @Column({ name: 'media_type', type: 'varchar', length: 100, nullable: true })
  mediaType?: string;

  @Column({ name: 'is_cover', default: false })
  isCover!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
