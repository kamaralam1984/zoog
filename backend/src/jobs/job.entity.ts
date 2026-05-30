import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../database/base.entity';

@Entity('jobs')
export class Job extends BaseEntity {
  @Column() title: string;
  @Column() company: string;
  @Column({ nullable: true }) location: string;
  @Column({ nullable: true }) type: string;       // Full-time, Remote, Internship, Contract
  @Column({ nullable: true }) domain: string;     // Engineering, Design, Product...
  @Column({ nullable: true }) salary: string;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true }) requirements: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) email: string;
  @Column({ default: false }) isVerified: boolean;
  @Column({ default: true }) isActive: boolean;
  @Column({ nullable: true }) expiresAt: Date;
}
