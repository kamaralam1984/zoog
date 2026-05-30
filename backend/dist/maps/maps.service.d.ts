export declare class MapsService {
    private readonly logger;
    private readonly NOMINATIM;
    private readonly OVERPASS;
    geocode(query: string): Promise<{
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
    reverseGeocode(lat: number, lon: number): Promise<{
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
    searchNearby(lat: number, lon: number, type: string, radius?: number): Promise<{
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
