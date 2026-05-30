import { NasaService } from './nasa.service';
export declare class NasaController {
    private svc;
    constructor(svc: NasaService);
    apod(): Promise<{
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
    images(q: string, page?: number): Promise<{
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
    mars(sol?: number): Promise<{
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
    neo(): Promise<{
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
