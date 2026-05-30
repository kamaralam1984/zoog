import { RssService } from './rss.service';
export declare class RssController {
    private svc;
    constructor(svc: RssService);
    getAll(category?: string): Promise<any>;
    feeds(): {
        name: string;
        category: string;
        credibility: number;
    }[];
}
