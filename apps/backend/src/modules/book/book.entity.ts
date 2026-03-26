import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../user/user.entity';
import { ReadingProgress } from '../reading/reading-progress.entity';
import { Bookmark } from '../reading/bookmark.entity';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  author: string;

  @Column({ nullable: true })
  cover: string;

  @Column()
  filePath: string;

  @Column()
  fileType: string;

  @Column('bigint')
  fileSize: number;

  @Column({ default: 0 })
  totalChapters: number;

  @Column('json', { nullable: true })
  chapters: Array<{ index: number; title: string; href?: string }>;

  @Column()
  userId: string;

  @ManyToOne(() => User, user => user.books, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => ReadingProgress, progress => progress.book)
  readingProgress: ReadingProgress[];

  @OneToMany(() => Bookmark, bookmark => bookmark.book)
  bookmarks: Bookmark[];

  @CreateDateColumn()
  createdAt: Date;
}
