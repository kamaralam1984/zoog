import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DiscoveryService } from './discovery.service';

@ApiTags('Discovery')
@Controller('discovery')
export class DiscoveryController {
  constructor(private svc: DiscoveryService) {}

  @Get('creators')
  @ApiOperation({ summary: 'Discover creators (GitHub users/orgs)' })
  creators(@Query('q') q = 'developer', @Query('type') type: any = 'all', @Query('page') page = 1) {
    return this.svc.discoverCreators(q, type, +page);
  }

  @Get('creators/trending')
  @ApiOperation({ summary: 'Trending creators by followers' })
  trendingCreators(@Query('language') lang = '') { return this.svc.getTrendingCreators(lang); }

  @Get('agencies')
  @ApiOperation({ summary: 'Discover agencies (Wikidata + business DB)' })
  agencies(@Query('q') q = 'digital agency', @Query('page') page = 1) {
    return this.svc.discoverAgencies(q, +page);
  }

  @Get('websites')
  @ApiOperation({ summary: 'Discover websites (Wayback Machine CDX)' })
  websites(@Query('q') q: string, @Query('page') page = 1) {
    return this.svc.discoverWebsites(q, +page);
  }

  @Get('products')
  @ApiOperation({ summary: 'Discover products (Open Food Facts)' })
  products(@Query('q') q = 'organic', @Query('page') page = 1) {
    return this.svc.discoverProducts(q, +page);
  }

  @Get('brands')
  @ApiOperation({ summary: 'Discover brands (Wikidata)' })
  brands(@Query('q') q: string, @Query('page') page = 1) {
    return this.svc.discoverBrands(q, +page);
  }

  @Get('local')
  @ApiOperation({ summary: 'Discover local places (Nominatim OSM)' })
  local(@Query('q') q: string, @Query('lat') lat?: number, @Query('lon') lon?: number, @Query('type') type = 'business') {
    return this.svc.discoverLocal(q, lat ? +lat : undefined, lon ? +lon : undefined, type);
  }

  @Get('marketplace')
  @ApiOperation({ summary: 'Discover marketplace repos + products' })
  marketplace(@Query('q') q = 'marketplace', @Query('page') page = 1) {
    return this.svc.discoverMarketplace(q, +page);
  }
}
