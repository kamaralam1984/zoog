import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WeatherService } from './weather.service';

@ApiTags('Weather')
@Controller('weather')
export class WeatherController {
  constructor(private svc: WeatherService) {}

  @Get()
  @ApiOperation({ summary: 'Get weather by city name (Open-Meteo free API)' })
  getWeather(@Query('city') city: string = 'New Delhi') {
    return this.svc.getWeather(city);
  }

  @Get('coords')
  @ApiOperation({ summary: 'Get weather by coordinates' })
  getByCoords(@Query('lat') lat: number, @Query('lon') lon: number) {
    return this.svc.getWeatherByCoords(+lat, +lon);
  }
}
