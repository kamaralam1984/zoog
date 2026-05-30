import { ConfigService } from '@nestjs/config';
export declare class NasaService {
    private config;
    private readonly logger;
    private readonly BASE;
    private key;
    constructor(config: ConfigService);
    getApod(): Promise<{
        title: any;
        date: any;
        explanation: any;
        url: any;
        hdUrl: any;
        mediaType: any;
        copyright: any;
        source: string;
        error?: undefined;
    } | {
        error: string;
        title?: undefined;
        date?: undefined;
        explanation?: undefined;
        url?: undefined;
        hdUrl?: undefined;
        mediaType?: undefined;
        copyright?: undefined;
        source?: undefined;
    }>;
    searchImages(query: string, page?: number): Promise<{
        query: string;
        total: any;
        page: number;
        results: any;
        source: string;
    } | {
        query: string;
        total: number;
        page: number;
        results: any[];
        source?: undefined;
    }>;
    getMarsPhotos(sol?: number): Promise<{
        sol: number;
        rover: string;
        photos: any;
        source: string;
        error?: undefined;
    } | {
        error: string;
        sol: number;
        rover?: undefined;
        photos?: undefined;
        source?: undefined;
    }>;
    getNeoFeed(): Promise<{
        date: string;
        count: any;
        asteroids: {
            name: any;
            diameter: any;
            hazardous: any;
            closeApproach: any;
            velocity: any;
        }[];
        source: string;
        error?: undefined;
    } | {
        error: string;
        date?: undefined;
        count?: undefined;
        asteroids?: undefined;
        source?: undefined;
    }>;
}
