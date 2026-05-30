import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SearchService, SearchType } from './search.service';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private searchService: SearchService) {}

  @Get()
  @ApiOperation({ summary: 'Universal search' })
  @ApiQuery({ name: 'q', required: true })
  @ApiQuery({ name: 'type', required: false, enum: ['web','news','images','research','code','jobs','business','startups','software'] })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  search(
    @Query('q') query: string,
    @Query('type') type: SearchType = 'web',
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.searchService.search(query, type, +page, +limit);
  }

  @Get('suggest')
  @ApiOperation({ summary: 'Search autocomplete suggestions' })
  suggest(@Query('q') query: string) {
    return this.searchService.getSuggestions(query);
  }

  @Get('universal')
  @ApiOperation({ summary: 'Universal search across all real data sources' })
  universal(@Query('q') query: string) {
    return this.searchService.universalSearch(query);
  }
}
