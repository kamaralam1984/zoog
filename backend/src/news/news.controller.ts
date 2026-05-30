import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { NewsService } from './news.service';

@ApiTags('News')
@Controller('news')
export class NewsController {
  constructor(private newsService: NewsService) {}

  @Get()
  @ApiOperation({ summary: 'All news — RSS + GDELT merged + ranked' })
  getNews(@Query('category') category?: string, @Query('page') page = 1, @Query('limit') limit = 20) {
    return this.newsService.getNews(category, +page, +limit);
  }

  @Get('trending')
  @ApiOperation({ summary: 'Trending topics from GDELT' })
  getTrending() { return this.newsService.getTrending(); }

  @Get('top')
  @ApiOperation({ summary: 'Top stories ranked by score' })
  topStories(@Query('limit') limit = 10) { return this.newsService.getTopStories(+limit); }

  @Get('technology')
  @ApiOperation({ summary: 'Live technology news' })
  technology(@Query('page') page = 1) { return this.newsService.getTechnologyNews(+page); }

  @Get('business')
  @ApiOperation({ summary: 'Live business + finance news' })
  business(@Query('page') page = 1) { return this.newsService.getBusinessNews(+page); }

  @Get('startups')
  @ApiOperation({ summary: 'Live startup news — YourStory, Inc42' })
  startups(@Query('page') page = 1) { return this.newsService.getStartupNews(+page); }

  @Get('india')
  @ApiOperation({ summary: 'Live India news — BBC, The Hindu, NDTV + GDELT' })
  india(@Query('page') page = 1) { return this.newsService.getIndiaNews(+page); }

  @Get('world')
  @ApiOperation({ summary: 'Live world news — BBC, Reuters + GDELT' })
  world(@Query('page') page = 1) { return this.newsService.getWorldNews(+page); }

  @Get('sports')
  @ApiOperation({ summary: 'Live sports news — ESPN Cricinfo, BBC Sports' })
  sports(@Query('page') page = 1) { return this.newsService.getSportsNews(+page); }

  @Get('science')
  @ApiOperation({ summary: 'Live science news — NASA, Science Daily' })
  science(@Query('page') page = 1) { return this.newsService.getScienceNews(+page); }

  @Get('category/:category')
  @ApiOperation({ summary: 'News by category with auto-categorization' })
  getByCategory(@Param('category') cat: string, @Query('page') page = 1, @Query('limit') limit = 10) {
    return this.newsService.getByCategory(cat, +page, +limit);
  }
}
