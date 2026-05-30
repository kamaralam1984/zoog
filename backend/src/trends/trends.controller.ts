import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TrendsService } from './trends.service';

@ApiTags('Trends')
@Controller('trends')
export class TrendsController {
  constructor(private svc: TrendsService) {}

  @Get()
  @ApiOperation({ summary: 'Trending topics (today/week/month) — GDELT + GitHub' })
  getTrending(@Query('period') period = 'today') { return this.svc.getTrending(period); }

  @Get('technology')
  @ApiOperation({ summary: 'Live technology trends — GDELT + GitHub repos' })
  technology() { return this.svc.getTechnologyTrends(); }

  @Get('startup')
  @ApiOperation({ summary: 'Live startup & software trends — GDELT + GitHub' })
  startup() { return this.svc.getStartupTrends(); }

  @Get('global')
  @ApiOperation({ summary: 'Global trends — GDELT world events' })
  global() { return this.svc.getGlobalTrends(); }

  @Get('india')
  @ApiOperation({ summary: 'India-specific trends — GDELT' })
  india() { return this.svc.getIndiaTrends(); }

  @Get('market')
  @ApiOperation({ summary: 'Market trends — Exchange rates + GDELT finance' })
  market() { return this.svc.getMarketTrends(); }

  @Get('category/:category')
  @ApiOperation({ summary: 'Trends by custom category — GDELT filter' })
  getByCategory(@Param('category') cat: string) { return this.svc.getByCategory(cat); }
}
