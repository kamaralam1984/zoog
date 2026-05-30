import { OnModuleInit } from '@nestjs/common';
import { Queue } from 'bull';
import { OpenSearchService } from '../opensearch/opensearch.service';
export interface CrawlResult {
    url: string;
    title: string;
    description: string;
    text: string;
    domain: string;
    language: string;
    crawledAt: string;
    status: 'success' | 'failed';
    error?: string;
}
export declare class CrawlerService implements OnModuleInit {
    private opensearch;
    private indexerQueue;
    private readonly logger;
    private indexed;
    private failed;
    private crawling;
    constructor(opensearch: OpenSearchService, indexerQueue: Queue);
    onModuleInit(): Promise<void>;
    private seedInitialUrls;
    crawlAndIndex(url: string): Promise<CrawlResult>;
    submitUrl(url: string): Promise<{
        queued: boolean;
        url: string;
    }>;
    submitBulk(urls: string[]): Promise<{
        queued: number;
        urls: string[];
    }>;
    getStats(): {
        indexed: number;
        failed: number;
        crawling: boolean;
        opensearchConnected: boolean;
    };
}
