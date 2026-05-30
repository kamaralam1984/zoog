import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export type NodeType = 'company' | 'startup' | 'software' | 'person' | 'product' | 'service' | 'brand' | 'website' | 'location' | 'news' | 'industry' | 'creator';

@Entity('knowledge_nodes')
export class KnowledgeNode {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ type: 'varchar' }) type: NodeType;
  @Column({ nullable: true }) description: string;
  @Column({ nullable: true }) website: string;
  @Column({ nullable: true }) location: string;
  @Column({ nullable: true }) industry: string;
  @Column({ nullable: true }) thumbnail: string;
  @Column({ type: 'jsonb', nullable: true }) properties: Record<string, any>;
  @Column({ default: 0 }) connectionCount: number;
  @Column({ default: true }) isActive: boolean;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
