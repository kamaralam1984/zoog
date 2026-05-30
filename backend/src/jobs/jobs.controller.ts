import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JobsService } from './jobs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Jobs')
@Controller('jobs')
export class JobsController {
  constructor(private svc: JobsService) {}

  @Get()
  @ApiOperation({ summary: 'List all jobs with filters' })
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('type') type?: string,
    @Query('domain') domain?: string,
    @Query('location') location?: string,
  ) {
    return this.svc.findAll(+page, +limit, type, domain, location);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search jobs' })
  search(@Query('q') q: string, @Query('page') page = 1, @Query('limit') limit = 10) {
    return this.svc.search(q, +page, +limit);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Job market stats' })
  stats() { return this.svc.getStats(); }

  @Get('seed')
  @ApiOperation({ summary: 'Seed sample jobs (dev only)' })
  seed() { return this.svc.seedJobs(); }

  @Get(':id')
  @ApiOperation({ summary: 'Get job by ID' })
  findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Post a new job' })
  create(@Body() body: any) { return this.svc.create(body); }
}
