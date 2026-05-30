import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KnowledgeNode } from './graph.entity';
import { KnowledgeEdge } from './graph-edge.entity';
import { GraphService } from './graph.service';
import { GraphController } from './graph.controller';

@Module({
  imports: [TypeOrmModule.forFeature([KnowledgeNode, KnowledgeEdge])],
  providers: [GraphService],
  controllers: [GraphController],
  exports: [GraphService],
})
export class GraphModule {}
