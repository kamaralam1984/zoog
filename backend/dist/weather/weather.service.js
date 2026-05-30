"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var WeatherService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherService = void 0;
const common_1 = require("@nestjs/common");
let WeatherService = WeatherService_1 = class WeatherService {
    constructor() {
        this.logger = new common_1.Logger(WeatherService_1.name);
        this.BASE = 'https://api.open-meteo.com/v1/forecast';
        this.GEO = 'https://geocoding-api.open-meteo.com/v1/search';
    }
    async getWeather(city) {
        try {
            const geoRes = await fetch(`${this.GEO}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();
            if (!geoData.results?.length)
                return { error: 'City not found', city };
            const { latitude, longitude, name, country } = geoData.results[0];
            const params = new URLSearchParams({
                latitude: latitude.toString(),
                longitude: longitude.toString(),
                current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
                daily: 'temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum',
                timezone: 'auto',
                forecast_days: '7',
            });
            const weatherRes = await fetch(`${this.BASE}?${params}`);
            const weatherData = await weatherRes.json();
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
                forecast: (weatherData.daily?.time || []).map((date, i) => ({
                    date,
                    maxTemp: weatherData.daily.temperature_2m_max[i],
                    minTemp: weatherData.daily.temperature_2m_min[i],
                    condition: this.getCondition(weatherData.daily.weather_code[i]),
                    precipitation: weatherData.daily.precipitation_sum[i],
                })),
                source: 'Open-Meteo (Free)',
            };
        }
        catch (e) {
            this.logger.error('Weather fetch failed', e);
            return { error: 'Weather service unavailable', city };
        }
    }
    async getWeatherByCoords(lat, lon) {
        try {
            const params = new URLSearchParams({
                latitude: lat.toString(),
                longitude: lon.toString(),
                current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
                timezone: 'auto',
            });
            const res = await fetch(`${this.BASE}?${params}`);
            const data = await res.json();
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
        }
        catch (e) {
            return { error: 'Weather service unavailable' };
        }
    }
    getCondition(code) {
        if (code === 0)
            return 'Clear Sky';
        if (code <= 3)
            return 'Partly Cloudy';
        if (code <= 9)
            return 'Foggy';
        if (code <= 19)
            return 'Drizzle';
        if (code <= 29)
            return 'Rain';
        if (code <= 39)
            return 'Snow';
        if (code <= 49)
            return 'Foggy';
        if (code <= 59)
            return 'Drizzle';
        if (code <= 69)
            return 'Rain';
        if (code <= 79)
            return 'Snow';
        if (code <= 89)
            return 'Thunderstorm';
        return 'Severe Storm';
    }
};
exports.WeatherService = WeatherService;
exports.WeatherService = WeatherService = WeatherService_1 = __decorate([
    (0, common_1.Injectable)()
], WeatherService);
//# sourceMappingURL=weather.service.js.map