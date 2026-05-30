import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { NasaService } from './nasa.service';

@ApiTags('NASA')
@Controller('nasa')
export class NasaController {
  constructor(private svc: NasaService) {}

  @Get('apod')
  @ApiOperation({ summary: 'Astronomy Picture of the Day' })
  apod() { return this.svc.getApod(); }

  @Get('images')
  @ApiOperation({ summary: 'Search NASA image library' })
  images(@Query('q') q: string, @Query('page') page = 1) { return this.svc.searchImages(q, +page); }

  @Get('mars')
  @ApiOperation({ summary: 'Mars Rover photos' })
  mars(@Query('sol') sol = 1000) { return this.svc.getMarsPhotos(+sol); }

  @Get('neo')
  @ApiOperation({ summary: 'Near Earth Objects today' })
  neo() { return this.svc.getNeoFeed(); }
}
