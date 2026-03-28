import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Books } from '../books/books.entity';

@Entity('book_files')
export class BookFiles {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'book_id' })
  bookId!: number;

  @ManyToOne(() => Books)
  @JoinColumn({ name: 'book_id' })
  book!: Books;

  @Column({ type: 'varchar', length: 300 })
  filename!: string;

  @Column({ name: 'file_path', type: 'varchar', length: 500 })
  filePath!: string;

  @Column({ name: 'file_size' })
  fileSize!: number;

  @Column({ name: 'epub_version', type: 'varchar', length: 10, nullable: true })
  epubVersion?: string;

  @Column({ name: 'toc_id', type: 'varchar', length: 100, nullable: true })
  tocId?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
