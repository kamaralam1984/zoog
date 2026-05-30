import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GraphService } from './graph.service';
import { NodeType } from './graph.entity';

@ApiTags('Knowledge Graph')
@Controller('graph')
export class GraphController {
  constructor(private svc: GraphService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Graph statistics — node/edge counts by type' })
  stats() { return this.svc.getStats(); }

  @Get('search')
  @ApiOperation({ summary: 'Search knowledge graph nodes' })
  search(@Query('q') q: string, @Query('type') type?: NodeType, @Query('limit') limit = 20) {
    return this.svc.search(q, type, +limit);
  }

  @Get('type/:type')
  @ApiOperation({ summary: 'Get all nodes of a type (company/startup/software/...)' })
  byType(@Param('type') type: NodeType, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.svc.getByType(type, +page, +limit);
  }

  @Get('node/:id')
  @ApiOperation({ summary: 'Get node with all connections' })
  node(@Param('id') id: string) { return this.svc.getNode(id); }

  @Post('node')
  @ApiOperation({ summary: 'Add a node to the knowledge graph' })
  addNode(@Body() body: { name: string; type: NodeType; description?: string; website?: string; location?: string; industry?: string }) {
    return this.svc.addNode(body.name, body.type, body);
  }

  @Post('edge')
  @ApiOperation({ summary: 'Add a relationship (edge) between two nodes' })
  addEdge(@Body() body: { fromId: string; toId: string; relation: string; description?: string }) {
    return this.svc.addEdge(body.fromId, body.toId, body.relation, body.description);
  }

  @Post('rebuild')
  @ApiOperation({ summary: 'Rebuild graph from existing DB data' })
  rebuild() { return this.svc.rebuildGraph(); }
}
