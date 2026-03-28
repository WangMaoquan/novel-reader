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

@Entity('bookmarks')
export class Bookmarks {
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

  @Column()
  position!: number;

  @Column({ type: 'text', nullable: true })
  note?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
