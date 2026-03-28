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

@Entity('reading_history')
export class ReadingHistory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'user_id' })
  userId!: number;

  @ManyToOne(() => Users)
  @JoinColumn({ name: 'user_id' })
  user!: Users;

  @Column({ name: 'chapter_id' })
  chapterId!: number;

  @ManyToOne(() => Chapters)
  @JoinColumn({ name: 'chapter_id' })
  chapter!: Chapters;

  @Column({ default: 0 })
  position!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
