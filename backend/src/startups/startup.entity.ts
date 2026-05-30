import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../database/base.entity';

@Entity('startups')
export class Startup extends BaseEntity {
  @Column() name: string;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true }) sector: string;
  @Column({ nullable: true }) stage: string;
  @Column({ nullable: true }) funding: string;
  @Column({ nullable: true }) location: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) founded: number;
  @Column({ nullable: true }) teamSize: number;
  @Column({ default: false }) isVerified: boolean;
  @Column({ default: true }) isActive: boolean;
}
