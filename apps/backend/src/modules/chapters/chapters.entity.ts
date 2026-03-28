import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { BookFiles } from '../book-files/book-files.entity';

@Entity('chapters')
export class Chapters {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'book_file_id' })
  bookFileId!: number;

  @ManyToOne(() => BookFiles)
  @JoinColumn({ name: 'book_file_id' })
  bookFile!: BookFiles;

  @Column({ name: 'spine_index' })
  spineIndex!: number;

  @Column({ type: 'varchar', length: 300 })
  href!: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  title?: string;

  @Column({ type: 'text', nullable: true })
  content?: string;

  @Column({ name: 'word_count', default: 0 })
  wordCount!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
