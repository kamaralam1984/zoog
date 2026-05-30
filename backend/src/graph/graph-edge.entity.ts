import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity('knowledge_edges')
@Index(['fromId', 'toId'], { unique: true })
export class KnowledgeEdge {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() fromId: string;
  @Column() toId: string;
  @Column() fromName: string;
  @Column() toName: string;
  @Column() relation: string; // "works_at", "competes_with", "built_by", "located_in", "part_of", "founded_by"
  @Column({ nullable: true }) description: string;
  @Column({ type: 'float', default: 1.0 }) weight: number;
  @CreateDateColumn() createdAt: Date;
}
