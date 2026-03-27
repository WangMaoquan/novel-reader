import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  author: string;

  @Column({ nullable: true })
  cover: string;

  @Column()
  filePath: string;

  @Column()
  fileType: string;

  @Column('int')
  fileSize: number;

  @Column({ default: 0 })
  totalChapters: number;

  @Column()
  userId: string;

  @CreateDateColumn()
  createdAt: string;
}
