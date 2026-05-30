import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../database/base.entity';

@Entity('software')
export class Software extends BaseEntity {
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true }) category: string;
  @Column({ nullable: true }) type: string; // open-source, freemium, paid, saas
  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true }) rating: number;
  @Column({ nullable: true }) downloads: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) github: string;
  @Column({ default: false }) isVerified: boolean;
  @Column({ default: true }) isActive: boolean;
}
