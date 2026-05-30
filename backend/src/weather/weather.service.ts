import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class WeatherService {
  private readonly logger = new Logger(WeatherService.name);
  private readonly BASE = 'https://api.open-meteo.com/v1/forecast';
  private readonly GEO = 'https://geocoding-api.open-meteo.com/v1/search';

  async getWeather(city: string) {
    try {
      // Step 1: Geocode city name
      const geoRes = await fetch(`${this.GEO}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      const geoData = await geoRes.json() as any;
      if (!geoData.results?.length) return { error: 'City not found', city };

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: Get weather
      const params = new URLSearchParams({
        latitude: latitude.toString(),
        longitude: longitude.toString(),
        current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
        daily: 'temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum',
        timezone: 'auto',
        forecast_days: '7',
      });
      const weatherRes = await fetch(`${this.BASE}?${params}`);
      const weatherData = await weatherRes.json() as any;

      return {
        city: name,
        country,
        latitude,
        longitude,
        current: {
          temperature: weatherData.current?.temperature_2m,
          feelsLike: weatherData.current?.apparent_temperature,
          humidity: weatherData.current?.relative_humidity_2m,
          windSpeed: weatherData.current?.wind_speed_10m,
          condition: this.getCondition(weatherData.current?.weather_code),
          unit: '°C',
        },
        forecast: (weatherData.daily?.time || []).map((date: string, i: number) => ({
          date,
          maxTemp: weatherData.daily.temperature_2m_max[i],
          minTemp: weatherData.daily.temperature_2m_min[i],
          condition: this.getCondition(weatherData.daily.weather_code[i]),
          precipitation: weatherData.daily.precipitation_sum[i],
        })),
        source: 'Open-Meteo (Free)',
      };
    } catch (e) {
      this.logger.error('Weather fetch failed', e);
      return { error: 'Weather service unavailable', city };
    }
  }

  async getWeatherByCoords(lat: number, lon: number) {
    try {
      const params = new URLSearchParams({
        latitude: lat.toString(),
        longitude: lon.toString(),
        current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
        timezone: 'auto',
      });
      const res = await fetch(`${this.BASE}?${params}`);
      const data = await res.json() as any;
      return {
        latitude: lat, longitude: lon,
        current: {
          temperature: data.current?.temperature_2m,
          feelsLike: data.current?.apparent_temperature,
          humidity: data.current?.relative_humidity_2m,
          windSpeed: data.current?.wind_speed_10m,
          condition: this.getCondition(data.current?.weather_code),
        },
        source: 'Open-Meteo (Free)',
      };
    } catch (e) {
      return { error: 'Weather service unavailable' };
    }
  }

  private getCondition(code: number): string {
    if (code === 0) return 'Clear Sky';
    if (code <= 3) return 'Partly Cloudy';
    if (code <= 9) return 'Foggy';
    if (code <= 19) return 'Drizzle';
    if (code <= 29) return 'Rain';
    if (code <= 39) return 'Snow';
    if (code <= 49) return 'Foggy';
    if (code <= 59) return 'Drizzle';
    if (code <= 69) return 'Rain';
    if (code <= 79) return 'Snow';
    if (code <= 89) return 'Thunderstorm';
    return 'Severe Storm';
  }
}
