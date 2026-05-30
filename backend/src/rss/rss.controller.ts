import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RssService } from './rss.service';

@ApiTags('RSS News')
@Controller('rss')
export class RssController {
  constructor(private svc: RssService) {}

  @Get()
  @ApiOperation({ summary: 'Get live news from RSS feeds' })
  getAll(@Query('category') category?: string) { return this.svc.getAllNews(category); }

  @Get('feeds')
  @ApiOperation({ summary: 'List all RSS feed sources' })
  feeds() { return this.svc.getFeedList(); }
}
