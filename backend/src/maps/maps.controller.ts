import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { MapsService } from './maps.service';

@ApiTags('Maps')
@Controller('maps')
export class MapsController {
  constructor(private svc: MapsService) {}

  @Get('geocode')
  @ApiOperation({ summary: 'Geocode a location query (OSM Nominatim)' })
  geocode(@Query('q') q: string) { return this.svc.geocode(q); }

  @Get('reverse')
  @ApiOperation({ summary: 'Reverse geocode coordinates' })
  reverse(@Query('lat') lat: number, @Query('lon') lon: number) {
    return this.svc.reverseGeocode(+lat, +lon);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Search nearby places (OSM Overpass)' })
  nearby(@Query('lat') lat: number, @Query('lon') lon: number, @Query('type') type = 'restaurant', @Query('radius') radius = 1000) {
    return this.svc.searchNearby(+lat, +lon, type, +radius);
  }
}
