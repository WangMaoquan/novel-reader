import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('bookmarks')
export class Bookmark {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  bookId: string;

  @Column('int')
  chapterIndex: number;

  @Column('int')
  position: number;

  @Column('text')
  content: string;

  @Column('text', { nullable: true })
  note: string;

  @Column('text')
  createdAt: string;
}
