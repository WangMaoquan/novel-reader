import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Users } from '../users/users.entity';
import { Chapters } from '../chapters/chapters.entity';

@Entity('user_books')
export class UserBooks {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'user_id' })
  userId!: number;

  @ManyToOne(() => Users)
  @JoinColumn({ name: 'user_id' })
  user!: Users;

  @Column({ name: 'book_id' })
  bookId!: number;

  @Column({ name: 'current_chapter_id', nullable: true })
  currentChapterId?: number;

  @ManyToOne(() => Chapters, { nullable: true })
  @JoinColumn({ name: 'current_chapter_id' })
  currentChapter?: Chapters;

  @Column({ name: 'reading_progress', default: 0 })
  readingProgress!: number;

  @Column({ name: 'last_read_at', type: 'timestamp', nullable: true })
  lastReadAt?: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
