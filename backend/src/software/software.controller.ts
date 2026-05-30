import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SoftwareService } from './software.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Software')
@Controller('software')
export class SoftwareController {
  constructor(private svc: SoftwareService) {}

  @Get()
  findAll(@Query('page') page = 1, @Query('limit') limit = 20, @Query('category') cat?: string, @Query('type') type?: string) {
    return this.svc.findAll(+page, +limit, cat, type);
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
