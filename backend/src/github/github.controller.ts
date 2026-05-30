import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GithubService } from './github.service';

@ApiTags('GitHub')
@Controller('github')
export class GithubController {
  constructor(private svc: GithubService) {}

  @Get('repos')
  @ApiOperation({ summary: 'Search GitHub repositories' })
  searchRepos(@Query('q') q: string, @Query('sort') sort = 'stars', @Query('page') page = 1) {
    return this.svc.searchRepos(q, sort, +page);
  }

  @Get('trending')
  @ApiOperation({ summary: 'Trending repositories' })
  trending(@Query('language') lang = '', @Query('since') since = 'daily') {
    return this.svc.getTrending(lang, since);
  }

  @Get('code')
  @ApiOperation({ summary: 'Search code on GitHub' })
  searchCode(@Query('q') q: string, @Query('page') page = 1) {
    return this.svc.searchCode(q, +page);
  }

  @Get('repo/:owner/:repo')
  @ApiOperation({ summary: 'Get repository details' })
  getRepo(@Param('owner') owner: string, @Param('repo') repo: string) {
    return this.svc.getRepo(owner, repo);
  }
}
