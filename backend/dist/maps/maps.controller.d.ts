import { MapsService } from './maps.service';
export declare class MapsController {
    private svc;
    constructor(svc: MapsService);
    geocode(q: string): Promise<{
        query: string;
        results: {
            id: any;
            name: any;
            lat: number;
            lon: number;
            type: any;
            address: any;
            boundingBox: any;
        }[];
        source: string;
    } | {
        query: string;
        results: any[];
        source?: undefined;
    }>;
    reverse(lat: number, lon: number): Promise<{
        lat: number;
        lon: number;
        name: any;
        address: any;
        source: string;
        error?: undefined;
    } | {
        lat: number;
        lon: number;
        error: string;
        name?: undefined;
        address?: undefined;
        source?: undefined;
    }>;
    nearby(lat: number, lon: number, type?: string, radius?: number): Promise<{
        lat: number;
        lon: number;
        type: string;
        radius: number;
        count: any;
        places: any;
        source: string;
        error?: undefined;
    } | {
        lat: number;
        lon: number;
        type: string;
        error: string;
        radius?: undefined;
        count?: undefined;
        places?: undefined;
        source?: undefined;
    }>;
}
