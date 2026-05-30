import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DirectoryService, DirectoryType } from './directory.service';

@ApiTags('Directory')
@Controller('directory')
export class DirectoryController {
  constructor(private svc: DirectoryService) {}

  @Get('search')
  @ApiOperation({ summary: 'Full indexed directory search across all types' })
  search(
    @Query('q') q: string,
    @Query('type') type: DirectoryType = 'all',
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.svc.search(q, type, +page, +limit);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Directory stats — total entries per category' })
  stats() { return this.svc.getStats(); }
}
