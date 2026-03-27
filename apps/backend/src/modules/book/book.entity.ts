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
import { Chapter } from './chapter.entity';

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

  @Column()
  userId: string;

  @ManyToOne(() => User, user => user.books, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => ReadingProgress, progress => progress.book)
  readingProgress: ReadingProgress[];

  @OneToMany(() => Bookmark, bookmark => bookmark.book)
  bookmarks: Bookmark[];

  @OneToMany(() => Chapter, chapter => chapter.book)
  chapters: Chapter[];

  @CreateDateColumn()
  createdAt: Date;
}
