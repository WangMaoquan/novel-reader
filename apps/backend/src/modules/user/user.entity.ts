import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { Book } from '../book/book.entity';
import { ReadingProgress } from '../reading/reading-progress.entity';
import { Bookmark } from '../reading/bookmark.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  nickname: string;

  @Column({ nullable: true })
  avatar: string;

  @Column('json', { nullable: true })
  settings: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Book, book => book.user)
  books: Book[];

  @OneToMany(() => ReadingProgress, progress => progress.user)
  readingProgress: ReadingProgress[];

  @OneToMany(() => Bookmark, bookmark => bookmark.user)
  bookmarks: Bookmark[];
}
