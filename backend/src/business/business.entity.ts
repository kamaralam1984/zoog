import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../database/base.entity';

@Entity('businesses')
export class Business extends BaseEntity {
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true }) industry: string;
  @Column({ nullable: true }) location: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) email: string;
  @Column({ nullable: true }) phone: string;
  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true }) rating: number;
  @Column({ nullable: true }) employees: string;
  @Column({ nullable: true }) founded: number;
  @Column({ default: false }) isVerified: boolean;
  @Column({ default: true }) isActive: boolean;
}
