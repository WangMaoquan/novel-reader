import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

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
}
