import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { User } from '../user/user.entity';
import { Book } from '../book/book.entity';

@Entity('reading_progress')
@Unique(['userId', 'bookId'])
export class ReadingProgress {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  bookId: string;

  @Column({ default: 0 })
  chapterIndex: number;

  @Column({ default: 0 })
  position: number;

  @Column('int', { default: 0 })
  percentage: number;

  @Column({ type: 'text', default: () => 'CURRENT_TIMESTAMP' })
  lastReadAt: string;

  @ManyToOne(() => User, user => user.readingProgress, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Book, book => book.readingProgress, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bookId' })
  book: Book;
}
