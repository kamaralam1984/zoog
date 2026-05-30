import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StartupsService } from './startups.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Startups')
@Controller('startups')
export class StartupsController {
  constructor(private svc: StartupsService) {}

  @Get()
  findAll(@Query('page') page = 1, @Query('limit') limit = 20, @Query('sector') sector?: string, @Query('stage') stage?: string) {
    return this.svc.findAll(+page, +limit, sector, stage);
  }

  @Get('search')
  search(@Query('q') q: string, @Query('page') page = 1) { return this.svc.search(q, +page); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  create(@Body() body: any) { return this.svc.create(body); }
}
