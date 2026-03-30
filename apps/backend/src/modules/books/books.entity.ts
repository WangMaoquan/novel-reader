import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Series } from '../series/series.entity';

@Entity('books')
export class Books {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'series_id', nullable: true })
  seriesId?: number;

  @ManyToOne(() => Series, { nullable: true })
  @JoinColumn({ name: 'series_id' })
  series?: Series;

  @Column({ name: 'volume_number' })
  volumeNumber!: number;

  @Column({ type: 'varchar', length: 500 })
  title!: string;

  @Column({ type: 'text' })
  authors!: string;

  @Column({ type: 'varchar', length: 10, default: 'zh' })
  language!: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  publisher?: string;

  @Column('text', { array: true, nullable: true })
  subjects?: string[];

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ name: 'source_url', type: 'varchar', length: 500, nullable: true })
  sourceUrl?: string;

  @Column({ name: 'cover_filename', type: 'varchar', length: 200, nullable: true })
  coverFilename?: string;

  @Column({ name: 'calibre_id', type: 'varchar', length: 100, nullable: true })
  calibreId?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  uuid?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
