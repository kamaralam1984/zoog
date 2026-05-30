export declare class WeatherService {
    private readonly logger;
    private readonly BASE;
    private readonly GEO;
    getWeather(city: string): Promise<{
        error: string;
        city: string;
        country?: undefined;
        latitude?: undefined;
        longitude?: undefined;
        current?: undefined;
        forecast?: undefined;
        source?: undefined;
    } | {
        city: any;
        country: any;
        latitude: any;
        longitude: any;
        current: {
            temperature: any;
            feelsLike: any;
            humidity: any;
            windSpeed: any;
            condition: string;
            unit: string;
        };
        forecast: any;
        source: string;
        error?: undefined;
    }>;
    getWeatherByCoords(lat: number, lon: number): Promise<{
        latitude: number;
        longitude: number;
        current: {
            temperature: any;
            feelsLike: any;
            humidity: any;
            windSpeed: any;
            condition: string;
        };
        source: string;
        error?: undefined;
    } | {
        error: string;
        latitude?: undefined;
        longitude?: undefined;
        current?: undefined;
        source?: undefined;
    }>;
    private getCondition;
}
