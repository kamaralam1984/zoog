import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { KnowledgeService } from './knowledge.service';

@ApiTags('Knowledge')
@Controller('knowledge')
export class KnowledgeController {
  constructor(private svc: KnowledgeService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search Wikipedia knowledge base' })
  search(@Query('q') q: string, @Query('limit') limit = 5) {
    return this.svc.search(q, +limit);
  }

  @Get('summary/:title')
  @ApiOperation({ summary: 'Get Wikipedia article summary' })
  getSummary(@Param('title') title: string) {
    return this.svc.getSummary(title);
  }

  @Get('panel')
  @ApiOperation({ summary: 'Get knowledge panel for a query' })
  getPanel(@Query('q') q: string) {
    return this.svc.getKnowledgePanel(q);
  }

  @Get('wikidata')
  @ApiOperation({ summary: 'Search Wikidata entities' })
  getWikidata(@Query('q') q: string) {
    return this.svc.getWikidata(q);
  }
}
