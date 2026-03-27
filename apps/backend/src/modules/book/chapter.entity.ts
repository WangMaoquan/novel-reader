import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Book } from './book.entity';

@Entity('chapters')
export class Chapter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('int')
  index: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  href: string;

  @Column()
  bookId: string;

  @ManyToOne(() => Book, book => book.chapters, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bookId' })
  book: Book;
}
