import { Entity, Column, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity('reading_progress')
@Unique(['userId', 'bookId'])
export class ReadingProgress {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  bookId: string;

  @Column('int', { default: 0 })
  chapterIndex: number;

  @Column('int', { default: 0 })
  position: number;

  @Column('int', { default: 0 })
  percentage: number;

  @Column('text', { default: () => 'CURRENT_TIMESTAMP' })
  lastReadAt: string;
}
