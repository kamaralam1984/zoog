import { TrendsService } from './trends.service';
export declare class TrendsController {
    private svc;
    constructor(svc: TrendsService);
    getTrending(period?: string): Promise<any>;
    technology(): Promise<any>;
    startup(): Promise<any>;
    global(): Promise<any>;
    india(): Promise<any>;
    market(): Promise<any>;
    getByCategory(cat: string): Promise<any>;
}
