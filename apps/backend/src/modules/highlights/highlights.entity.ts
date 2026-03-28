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

@Entity('highlights')
export class Highlights {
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

  @Column({ name: 'start_position' })
  startPosition!: number;

  @Column({ name: 'end_position' })
  endPosition!: number;

  @Column({ name: 'highlight_color', type: 'varchar', length: 20, default: '#FFD700' })
  highlightColor!: string;

  @Column({ type: 'text', nullable: true })
  note?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
