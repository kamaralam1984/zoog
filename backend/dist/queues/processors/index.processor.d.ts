import { Job } from 'bull';
import { CrawlerService } from '../../crawler/crawler.service';
export declare class IndexProcessor {
    private crawlerService;
    private readonly logger;
    constructor(crawlerService: CrawlerService);
    handleCrawl(job: Job<{
        url: string;
    }>): Promise<import("../../crawler/crawler.service").CrawlResult>;
    handleReindex(job: Job<{
        type: string;
        id: string;
    }>): Promise<void>;
}
