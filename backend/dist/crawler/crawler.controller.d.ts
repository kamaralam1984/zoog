import { CrawlerService } from './crawler.service';
export declare class CrawlerController {
    private svc;
    constructor(svc: CrawlerService);
    submitUrl(body: {
        url: string;
    }): Promise<{
        queued: boolean;
        url: string;
    }>;
    submitBulk(body: {
        urls: string[];
    }): Promise<{
        queued: number;
        urls: string[];
    }>;
    stats(): {
        indexed: number;
        failed: number;
        crawling: boolean;
        opensearchConnected: boolean;
    };
}
