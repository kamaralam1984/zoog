import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BusinessService } from './business.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Business')
@Controller('business')
export class BusinessController {
  constructor(private svc: BusinessService) {}

  @Get()
  @ApiOperation({ summary: 'List all businesses' })
  findAll(@Query('page') page = 1, @Query('limit') limit = 20, @Query('industry') industry?: string, @Query('search') search?: string) {
    return this.svc.findAll(+page, +limit, industry, search);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search businesses' })
  search(@Query('q') q: string, @Query('page') page = 1, @Query('limit') limit = 10) {
    return this.svc.search(q, +page, +limit);
  }

  @Get('analytics')
  @ApiOperation({ summary: 'Industry breakdown + total count' })
  analytics() { return this.svc.getAnalytics(); }

  @Get('rankings')
  @ApiOperation({ summary: 'Top businesses by rating' })
  rankings(@Query('limit') limit = 10) { return this.svc.getTopRankings(+limit); }

  @Get(':id/competitors')
  @ApiOperation({ summary: 'Competitors in the same industry' })
  competitors(@Param('id') id: string, @Query('limit') limit = 5) {
    return this.svc.getCompetitors(id, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get business by ID' })
  findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create business listing' })
  create(@Body() body: any) { return this.svc.create(body); }
}
